import storage from '@react-native-async-storage/async-storage';
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import React from 'react';
import {Linking, PermissionsAndroid} from 'react-native';

import App from '../src/App';
import CallCard from '../src/CallCard';
import CallCardModule from '../src/native/NativeCallCard';

const CONTACT_CALLS = /^Include saved contacts/;

const contactCalls = () => screen.getByRole('switch', {name: CONTACT_CALLS});

const missedCalls = () =>
  screen.getByRole('switch', {name: /^Missed call notifications/});

const setMissedCallsStatus = (status: string) =>
  jest.mocked(CallCardModule.getMissedCallsStatus).mockReturnValue(status);

const answerRequest = (
  answer: Awaited<ReturnType<typeof PermissionsAndroid.request>>,
) => jest.spyOn(PermissionsAndroid, 'request').mockResolvedValueOnce(answer);

const openSettings = async (status: string) => {
  setStatus(status);
  await render(<App />);
  await fireEvent.press(screen.getByLabelText('Settings'));
};

const setStatus = (status: string) =>
  jest.mocked(CallCardModule.getStatus).mockReturnValue(status);

beforeEach(async () => {
  await storage.clear();
  jest.clearAllMocks();
  setStatus('off');
  jest.mocked(CallCardModule.canSeeContacts).mockReturnValue(false);
  jest.spyOn(Linking, 'openSettings').mockResolvedValue();
});

test('shows where a call is from', async () => {
  await render(
    <CallCard number="+302310123456" isUnverified={false} isExample={false} />,
  );
  expect(screen.getByText('Greece')).toBeOnTheScreen();
  expect(screen.getByText('Thessaloniki · Landline')).toBeOnTheScreen();
  await fireEvent.press(screen.getByLabelText('Close'));
  expect(CallCardModule.hide).toHaveBeenCalledTimes(1);
});

test('warns about a suspicious call', async () => {
  await render(
    <CallCard number="+33162123456" isUnverified={false} isExample={false} />,
  );
  expect(screen.getByText('Likely sales call')).toBeOnTheScreen();
});

test('hides itself when the caller has no number', async () => {
  await render(
    <CallCard number="private" isUnverified={false} isExample={false} />,
  );
  expect(CallCardModule.hide).toHaveBeenCalledTimes(1);
});

test('keeps callers in the recent numbers', async () => {
  for (let call = 0; call < 2; call += 1) {
    const card = await render(
      <CallCard number="+33270123456" isUnverified={false} isExample={false} />,
    );
    await waitFor(() =>
      expect(CallCardModule.describeCall).toHaveBeenCalledTimes(call + 1),
    );
    await card.unmount();
  }
  expect(CallCardModule.describeCall).toHaveBeenCalledWith(
    '+33270123456',
    'Missed call from France',
    'Likely sales call · +33 2 70 12 34 56',
  );
  await render(<App />);
  expect(
    await screen.findByText('Called 2 times · Likely sales call'),
  ).toBeOnTheScreen();
});

test('keeps out saved contacts and the example', async () => {
  jest.mocked(CallCardModule.screenCall).mockResolvedValueOnce('saved');
  await render(
    <CallCard number="+302310123456" isUnverified={false} isExample={false} />,
  );
  await waitFor(() => expect(CallCardModule.screenCall).toHaveBeenCalled());
  await render(
    <CallCard number="+442079460958" isUnverified={false} isExample />,
  );
  expect(CallCardModule.screenCall).toHaveBeenCalledTimes(1);
  expect(CallCardModule.describeCall).not.toHaveBeenCalled();
  expect(await storage.getItem('history')).toBeNull();
});

test.each([
  ['+33162123456', {sales: true}, true],
  ['+33162123456', {fake: true}, false],
  ['+3311111111111111', {fake: true}, true],
  ['+302310123456', {countries: ['GR']}, true],
  ['+302310123456', {countries: ['FR'], sales: true, fake: true}, false],
  ['112', {countries: ['GR'], fake: true}, false],
])('silences %s with %p: %p', async (number, rules, isUnwanted) => {
  jest
    .mocked(CallCardModule.getSilenceRules)
    .mockReturnValueOnce(JSON.stringify(rules));
  await render(
    <CallCard number={number} isUnverified={false} isExample={false} />,
  );
  await waitFor(() =>
    expect(CallCardModule.screenCall).toHaveBeenCalledWith(number, isUnwanted),
  );
});

test('says when a call was silenced', async () => {
  jest.mocked(CallCardModule.screenCall).mockResolvedValueOnce('silenced');
  await render(
    <CallCard number="+33162123456" isUnverified={false} isExample={false} />,
  );
  expect(
    await screen.findByText('Find Phone Country · Silenced'),
  ).toBeOnTheScreen();
});

test('turns on from the tip, which then goes away', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('on');
  await render(<App />);
  await fireEvent.press(await screen.findByText('See where calls come from'));
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText('Ready for calls')).toBeOnTheScreen();
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
  await fireEvent.press(screen.getByText('Try it'));
  expect(CallCardModule.showExample).toHaveBeenCalledWith('+442079460958');
});

test('explains what to do when another app was chosen', async () => {
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('off');
  await render(<App />);
  await fireEvent.press(await screen.findByText('See where calls come from'));
  await fireEvent.press(screen.getAllByText('Turn on').at(-1)!);
  expect(await screen.findByText(/^Still off/)).toBeOnTheScreen();
});

test('keeps a hidden tip hidden', async () => {
  const first = await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Hide tip'));
  await first.unmount();
  await render(<App />);
  await screen.findByText(/^Who called\?/);
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
});

test('reminds you of the missing permission, even after hiding the tip', async () => {
  const first = await render(<App />);
  await fireEvent.press(await screen.findByLabelText('Hide tip'));
  await fireEvent.press(screen.getByLabelText('Settings'));
  await fireEvent.press(screen.getByText('Show on calls'));
  jest.mocked(CallCardModule.turnOn).mockResolvedValueOnce('blocked');
  await fireEvent.press(screen.getByText('Turn on'));
  await first.unmount();
  setStatus('blocked');
  await render(<App />);
  await fireEvent.press(await screen.findByText('Open settings'));
  expect(CallCardModule.openOverlaySettings).toHaveBeenCalledTimes(1);
  expect(screen.getAllByText('One permission missing')).toHaveLength(2);
});

test('offers nothing on phones that cannot do it', async () => {
  await openSettings('unsupported');
  expect(screen.queryByLabelText('Hide tip')).toBeNull();
  expect(screen.getByText('About this app')).toBeOnTheScreen();
  expect(screen.queryByText('Show on calls')).toBeNull();
});

test('keeps the call options out of the settings until it is on', async () => {
  await openSettings('off');
  expect(screen.getByText('Show on calls')).toBeOnTheScreen();
  expect(screen.queryByText('Silence calls')).toBeNull();
});

test('goes back to the settings from a page opened there', async () => {
  await openSettings('on');
  await fireEvent.press(screen.getByText('Show on calls'));
  expect(screen.getByText('Ready for calls')).toBeOnTheScreen();
  await fireEvent.press(screen.getAllByLabelText('Close').at(-1)!);
  expect(await screen.findByText('Include saved contacts')).toBeOnTheScreen();
});

test('includes saved contacts once Android allows it', async () => {
  const request = answerRequest('granted');
  await openSettings('on');
  expect(contactCalls()).not.toBeChecked();
  await fireEvent.press(contactCalls());
  expect(request).toHaveBeenCalledWith('android.permission.READ_CONTACTS');
  expect(contactCalls()).toBeChecked();
});

test('leaves saved contacts out when the request is declined', async () => {
  answerRequest('denied');
  await openSettings('on');
  await fireEvent.press(contactCalls());
  expect(contactCalls()).not.toBeChecked();
  expect(Linking.openSettings).not.toHaveBeenCalled();
});

test('points to the settings when Android no longer asks', async () => {
  answerRequest('never_ask_again');
  await openSettings('on');
  await fireEvent.press(contactCalls());
  expect(screen.getByText(/Tap, then allow Contacts/)).toBeOnTheScreen();
  expect(Linking.openSettings).not.toHaveBeenCalled();
  await fireEvent.press(contactCalls());
  expect(Linking.openSettings).toHaveBeenCalledTimes(1);
});

test('turns saved contacts off in the settings', async () => {
  jest.mocked(CallCardModule.canSeeContacts).mockReturnValue(true);
  await openSettings('on');
  expect(contactCalls()).toBeChecked();
  await fireEvent.press(contactCalls());
  expect(Linking.openSettings).toHaveBeenCalledTimes(1);
});

test('chooses which calls to silence', async () => {
  await openSettings('on');
  await fireEvent.press(screen.getByText('Silence calls'));
  await fireEvent.press(
    screen.getByRole('switch', {name: 'Likely sales calls'}),
  );
  await fireEvent.press(screen.getByText('Add a country'));
  await fireEvent.press(screen.getByText('Albania'));
  expect(CallCardModule.setSilenceRules).toHaveBeenLastCalledWith(
    JSON.stringify({fake: false, sales: true, countries: ['AL']}),
  );
  await fireEvent.press(screen.getAllByLabelText('Close').at(-1)!);
  await fireEvent.press(
    await screen.findByText('Likely sales calls · Albania'),
  );
  await fireEvent.press(screen.getByLabelText('Remove Albania'));
  await fireEvent.press(
    screen.getByRole('switch', {name: 'Likely sales calls'}),
  );
  expect(CallCardModule.setSilenceRules).toHaveBeenLastCalledWith('');
});

describe('missed call notifications', () => {
  beforeEach(() => {
    setMissedCallsStatus('off');
    jest.mocked(CallCardModule.setMissedCalls).mockImplementation(isOn => {
      setMissedCallsStatus(isOn ? 'blocked' : 'off');
    });
  });

  test('turn on once Android allows them', async () => {
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockImplementationOnce(async () => {
        setMissedCallsStatus('on');
        return 'granted';
      });
    await openSettings('on');
    await fireEvent.press(missedCalls());
    expect(missedCalls()).toBeChecked();
    await fireEvent.press(missedCalls());
    expect(CallCardModule.setMissedCalls).toHaveBeenLastCalledWith(false);
  });

  test('stay off when the request is declined', async () => {
    answerRequest('denied');
    await openSettings('on');
    await fireEvent.press(missedCalls());
    expect(CallCardModule.setMissedCalls).toHaveBeenLastCalledWith(false);
    expect(missedCalls()).not.toBeChecked();
  });

  test('point to the settings when Android no longer asks', async () => {
    answerRequest('never_ask_again');
    await openSettings('on');
    await fireEvent.press(missedCalls());
    expect(
      screen.getByText('Tap, then allow notifications.'),
    ).toBeOnTheScreen();
    await fireEvent.press(missedCalls());
    expect(CallCardModule.openNotificationSettings).toHaveBeenCalledTimes(1);
  });
});
