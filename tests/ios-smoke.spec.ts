import { expect, test } from '@mobilewright/test';

const settingsBundleId = 'com.apple.Preferences';

test('Settings About displays the iPhone model and iOS version', async ({ device, screen }) => {
  await device.launchApp(settingsBundleId);

  const generalSettings = screen.getByTestId('com.apple.settings.general');
  if (!(await generalSettings.exists())) {
    if (await screen.getByTestId('ProductModelName').exists()) {
      await screen.getByRole('button').first().tap();
    }

    if (await screen.getByTestId('About').exists()) {
      await screen.getByRole('button').first().tap();
    }
  }

  await generalSettings.tap();
  const about = screen.getByTestId('About');
  await expect(about).toBeVisible();
  await about.tap();

  await expect(screen.getByTestId('ProductModelName')).toBeVisible();
  await expect(screen.getByTestId('SW_VERSION_SPECIFIER')).toBeVisible();
  await expect(screen.getByText(/^iPhone\s+16\s+Pro$/)).toBeVisible();
  await expect(screen.getByText(/^\d+\.\d+(?:\.\d+)?$/)).toBeVisible();
});
