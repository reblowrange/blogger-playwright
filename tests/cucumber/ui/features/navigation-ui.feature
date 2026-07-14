@ui @navigation
Feature: UI Navigation
  As a visitor
  I want to navigate through the blogger application
  So that I can access different sections easily

  @ui-nav
  Scenario: Navigation bar is visible on all pages
    Given I am on the blogs page
    Then I should see the navigation bar
    And the navigation bar should contain the app logo or title

  @ui-nav
  Scenario: Guest user sees login and register links
    Given I am not logged in
    And I am on the blogs page
    Then I should see a "Sign In" link in the navigation
    And I should see a "Sign Up" link in the navigation

  @ui-nav
  Scenario: Logged-in user sees profile and create links
    Given I am logged in
    And I am on the blogs page
    Then I should see a "Create Blog" link in the navigation
    And I should see a "Profile" link in the navigation
    And I should see a "Logout" button in the navigation

  @ui-nav @not-found
  Scenario: 404 page displayed for invalid routes
    When I navigate to "/invalid-route-xyz"
    Then I should see the 404 not found page
    And I should see a link to go back to blogs
