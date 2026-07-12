Feature: Comment Management
  As a blogger
  I want to comment on blog posts and manage my comments
  So that I can engage in discussions with other bloggers

  Background:
    Given I am an authenticated blogger
    And I have created a blog with title "Blog for Comment Testing" and content "This post exists for testing comments"

  # ── Comment CRUD ──

  @comments @crud
  Scenario: Add a comment to a blog post
    When I add a comment "Great article! Very clear explanation." to the blog
    Then I should receive a 201 status code
    And the comment response should have text "Great article! Very clear explanation."
    And the comment response should have a valid id
    And the comment response should have a creation date
    And the comment response should have a created by field

  @comments @crud
  Scenario: List comments for a blog
    Given I have added the following comments to the blog:
      | comment                                    |
      | First comment - great post!                |
      | Second comment - very informative           |
      | Third comment - I learned a lot            |
    When I fetch comments for the blog
    Then I should receive a 200 status code
    And the response should be a list with at least 3 comments

  @comments @crud
  Scenario: Fetch a comment by its id
    Given I have added a comment "Fetchable comment for testing" to the blog
    When I fetch the comment by its id
    Then I should receive a 200 status code
    And the comment response should have text "Fetchable comment for testing"

  @comments @crud
  Scenario: Delete own comment
    Given I have added a comment "Comment to be deleted" to the blog
    When I delete the comment
    Then I should receive a 204 status code

  @comments @crud
  Scenario: Deleted comment returns 404
    Given I have added a comment "This will be gone" to the blog
    And I delete the comment
    When I fetch the comment by its id
    Then I should receive a 404 status code

  # ── Blog with embedded comments ──

  @comments @embedded
  Scenario: Blog detail includes embedded comments
    Given I have added the following comments to the blog:
      | comment                                  |
      | Embedded comment one                     |
      | Embedded comment two                     |
      | Embedded comment three                   |
      | Embedded comment four                    |
    When I fetch the blog by its id
    Then I should receive a 200 status code
    And the blog should have 4 embedded comments

  # ── Validation & Error Handling ──

  @comments @validation @negative
  Scenario: Reject empty comment
    When I add a comment "" to the blog
    Then I should receive a 400 status code

  @comments @validation @negative
  Scenario: Comment on non-existent blog returns 404
    When I add a comment "Ghost comment" to blog with id 999999
    Then I should receive a 404 status code

  @comments @validation @negative
  Scenario: Fetch non-existent comment returns 404
    When I fetch comment with id 999999
    Then I should receive a 404 status code

  @comments @validation @negative
  Scenario: Delete non-existent comment returns 404
    When I delete comment with id 999999
    Then I should receive a 404 status code
