import { expect, test } from '@mobilewright/test';

const appId = 'com.androidsample.generalstore';

test('completes the General Store shopping flow', async ({ app, device, screen }) => {
  await app.clearData();
  await device.launchApp(appId);

  await screen.getByTestId('spinnerCountry').tap();
  await screen.getByText('Argentina', { exact: true }).tap();
  const country = screen.getByText('Argentina', { exact: true });
  const name = screen.getByTestId('nameField');
  const maleRadio = screen.getByTestId('radioMale');

  await expect(country).toBeVisible();
  await name.fill('Rahul Shetty');
  await expect(name).toHaveValue('Rahul Shetty');
  await maleRadio.tap();
  await expect(maleRadio).toBeChecked();
  await screen.getByTestId('btnLetsShop').tap();
  await expect(screen.getByText('Products', { exact: true })).toBeVisible();

  const addToCart = screen.getByText('ADD TO CART', { exact: true });
  await expect(addToCart).toHaveCount(2);
  await expect(screen.getByText('Air Jordan 4 Retro', { exact: true })).toBeVisible();
  await addToCart.nth(0).tap();
  await expect(screen.getByText('ADDED TO CART', { exact: true })).toHaveCount(1);
  await addToCart.nth(0).tap();
  await expect(screen.getByText('ADDED TO CART', { exact: true })).toHaveCount(2);
  await expect(screen.getByText('Air Jordan 1 Mid SE', { exact: true })).toBeVisible();

  await screen.getByTestId('appbar_btn_cart').tap();
  await expect(screen.getByText('Cart', { exact: true })).toBeVisible();
  await expect(screen.getByText('Air Jordan 4 Retro', { exact: true })).toBeVisible();
  await expect(screen.getByText('Air Jordan 1 Mid SE', { exact: true })).toBeVisible();
  await expect(screen.getByTestId('totalAmountLbl')).toHaveText('$ 280.97');

  const discountEmails = screen.getByRole('checkbox', {
    name: 'Send me e-mails on discounts related to selected products in future',
  });
  await discountEmails.check();
  await expect(discountEmails).toBeChecked();
  await screen.getByTestId('btnProceed').tap();
  await expect(screen.getByTestId('webView')).toBeVisible();
});
