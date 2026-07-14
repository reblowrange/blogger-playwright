@ui @blogs
Feature: UI Blog Detail
  As a visitor
  I want to view a full blog post
  So that I can read the complete content and comments

  @ui-blog-detail
  Scenario: View a blog post detail page
    Given there is a blog post in the system
    When I navigate to the blog detail page
    Then I should see the blog title
    And I should see the full blog content
    And I should see the author information

  @ui-blog-detail
  Scenario: View comments on a blog post
    Given there is a blog post with comments
    When I navigate to the blog detail page
    Then I should see the comments section
    And I should see the list of comments

  @ui-blog-detail @comments
  Scenario: Add a comment to a blog post
    Given I am logged in
    And I am on a blog detail page
    When I enter a comment "Great article, thanks for sharing!"
    And I submit the comment
    Then the comment "Great article, thanks for sharing!" should appear in the comments list

  @ui-blog-detail @comments @negative
  Scenario: Cannot add an empty comment
    Given I am logged in
    And I am on a blog detail page
    When I try to submit an empty comment
    Then the comment should not be submitted
    And I should see a comment validation message

  @ui-blog-detail
  Scenario: Navigate back to blog list from detail
    Given I am on a blog detail page
    When I click the back or home navigation
    Then I should be on the blogs listing page
