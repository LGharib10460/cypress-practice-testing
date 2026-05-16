import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import HomePage from '../../pages/HomePage';
import NavigationPage from '../../pages/NavigationPage';
import ContactPage from '../../pages/ContactPage';
import LoginPage from '../../pages/LoginPage';

const homePage = new HomePage();
const navPage = new NavigationPage();
const contactPage = new ContactPage();
const loginPage = new LoginPage();

// ============================================
// WHEN STEPS
// ============================================

When('I click on {string} in the navigation', (menuItem) => {
  navPage.navigateTo(menuItem);
});

When('I navigate to the contact page', () => {
  navPage.goToContact();
});

When('I click on the website logo', () => {
  navPage.clickLogo();
});

When('I change the language to {string}', (language) => {
  navPage.changeLanguage(language);
});

// ============================================
// THEN STEPS
// ============================================

Then('I should be on the {string} page', (page) => {
  cy.url().should('include', page.toLowerCase().replace(' ', '-'));
});

Then('I should see products related to {string}', (category) => {
  homePage.verifyProductsDisplayed();
});

Then('I should see the contact form', () => {
  contactPage.verifyFormDisplayed();
});

Then('I should be on the login page', () => {
  loginPage.verifyUrlContains('/auth/login');
});

Then('I should see the login form', () => {
  loginPage.verifyLoginFormDisplayed();
});

Then('I should be on the home page', () => {
  homePage.verifyUrlContains('/');
});

Then('the page should display in {string}', (language) => {
  navPage.verifyCurrentLanguage(language);
});