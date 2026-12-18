/**
 * @format
 */

import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

it('renders the welcome screen and navigation links', async () => {
  let app;
  await renderer.act(() => {
    app = renderer.create(<App />);
  });
  const tree = JSON.stringify(app.toJSON());
  expect(tree).toContain('Welcome to React');
  expect(tree).toContain('See Your Changes');
  expect(tree).toContain('React Native Basics');
  await renderer.act(() => app.unmount());
});
