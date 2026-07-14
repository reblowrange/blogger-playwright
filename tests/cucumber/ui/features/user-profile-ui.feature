@ui @profile
Feature: UI User Profile
  As a logged-in user
  I want to view and update my profile
  So that I can manage my personal information

  @ui-profile
  Scenario: View user profile page
    Given I am logged in
    When I navigate to the profile page
    Then I should see my profile information
    And I should see my first name
    And I should see my last name
    And I should see my email

  @ui-profile @edit
  Scenario: Update profile information
    Given I am logged in
    And I am on the profile page
    When I update my first name to "UpdatedFirst"
    And I save the profile changes
    Then I should see the updated first name "UpdatedFirst"
    And I should see a success message

  @ui-profile @guard
  Scenario: Unauthenticated user cannot access profile page
    Given I am not logged in
    When I navigate to the profile page directly
    Then I should be redirected to the login page

  @ui-profile
  Scenario: Profile page shows user's blog posts
    Given I am logged in
    And I have created blog posts
    When I navigate to the profile page
    Then I should see my blog posts listed
