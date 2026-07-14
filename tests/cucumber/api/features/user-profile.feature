Feature: User Profile Management
  As a registered blogger
  I want to view and update my profile
  So that my account information stays current

  # ── Profile Retrieval ──

  @profile
  Scenario: View my profile as an authenticated user
    Given I am an authenticated blogger
    When I fetch my profile
    Then I should receive a 200 status code
    And the profile should have my first name
    And the profile should have my last name
    And the profile should have my email
    And the profile should have my username
    And the profile should have role "ROLE_BLOGGER"

  @profile @negative
  Scenario: Reject unauthenticated profile request
    When I fetch my profile without authentication
    Then I should receive a 401 status code

  # ── Profile Update ──

  @profile @update
  Scenario: Update first and last name
    Given I am an authenticated blogger
    When I update my profile with first name "Alexander" and last name "Smith"
    Then I should receive a 200 status code
    And the profile should have first name "Alexander"
    And the profile should have last name "Smith"
    And the profile should have my username

  @profile @update
  Scenario: Verify profile update persists
    Given I am an authenticated blogger
    And I update my profile with first name "Persisted" and last name "User"
    When I fetch my profile
    Then the profile should have first name "Persisted"

  @profile @update
  Scenario: Update email address
    Given I am an authenticated blogger
    When I update my profile with a new email address
    Then I should receive a 200 status code
    And the profile email should be updated

  @profile @update @negative
  Scenario: Reject profile update with empty required fields
    Given I am an authenticated blogger
    When I update my profile with empty fields
    Then I should receive a 400 status code
