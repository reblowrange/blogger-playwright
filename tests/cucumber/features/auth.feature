Feature: User Authentication
  As a blogger
  I want to register and sign in to the platform
  So that I can create and manage my blog posts

  @auth @registration
  Scenario: Successful user registration
    Given I am a new user with valid registration details
    When I register on the platform
    Then I should receive a 200 status code
    And the response should contain an access token
    And the response should contain my full name
    And the response should contain my username
    And the response should contain my email
    And the response should have role "ROLE_BLOGGER"

  @auth @registration @negative
  Scenario: Registration fails with missing required fields
    Given I am a new user with the following details:
      | firstName | lastName | email | username | password |
      |           |          |       |          |          |
    When I register on the platform
    Then I should receive a 400 status code

  @auth @registration @negative
  Scenario: Registration fails with short username
    Given I am a new user with the following details:
      | firstName | lastName | email              | username | password   |
      | Test      | User     | short@example.com  | ab       | Secure@123 |
    When I register on the platform
    Then I should receive a 400 status code

  @auth @signin
  Scenario: Successful sign in with valid credentials
    Given a registered user exists on the platform
    When I sign in with valid credentials
    Then I should receive a 200 status code
    And the response should contain an access token
    And the response should contain my username
    And the response should contain my email

  @auth @signin @negative
  Scenario: Sign in fails with wrong password
    Given a registered user exists on the platform
    When I sign in with username and password "WrongPassword!"
    Then I should receive a 401 status code

  @auth @signin @negative
  Scenario: Sign in fails with non-existent user
    When I sign in with username "ghost_user_not_real" and password "anything"
    Then I should receive a 401 status code

  @auth @token @negative
  Scenario: Refresh token fails without authorization header
    When I request a token refresh without authorization
    Then I should receive a 401 or 403 status code

  @auth @token @negative
  Scenario: Refresh token fails with invalid token
    When I request a token refresh with token "invalid.token.value"
    Then I should receive a 401 or 403 status code
