@ui @auth
Feature: UI Authentication
  As a visitor
  I want to register and log in through the UI
  So that I can access protected features

  @ui-register
  Scenario: Successful user registration via UI
    Given I am on the registration page
    When I fill in the registration form with valid details
    And I submit the registration form
    Then I should be redirected to the blogs page
    And I should see a logged-in navigation state

  @ui-register @negative
  Scenario: Registration fails with empty fields
    Given I am on the registration page
    When I submit the registration form without filling any fields
    Then I should see validation error messages
    And I should remain on the registration page

  @ui-register @negative
  Scenario: Registration fails with short username
    Given I am on the registration page
    When I fill in the registration form with username "ab"
    And I submit the registration form
    Then I should see a username validation error

  @ui-login
  Scenario: Successful login via UI
    Given a registered user exists
    And I am on the login page
    When I enter valid credentials
    And I click the sign in button
    Then I should be redirected to the blogs page
    And I should see a logged-in navigation state

  @ui-login @negative
  Scenario: Login fails with wrong password
    Given a registered user exists
    And I am on the login page
    When I enter the username and an incorrect password
    And I click the sign in button
    Then I should see a login error message
    And I should remain on the login page

  @ui-login @negative
  Scenario: Login fails with non-existent user
    Given I am on the login page
    When I enter a non-existent username and any password
    And I click the sign in button
    Then I should see a login error message

  @ui-logout
  Scenario: User can log out
    Given I am logged in
    When I click the logout button
    Then I should see the guest navigation state
    And I should be redirected to the blogs page
