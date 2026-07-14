@ui @blogs @crud
Feature: UI Blog Create and Edit
  As a logged-in blogger
  I want to create and edit blog posts through the UI
  So that I can publish and update my content

  @ui-blog-create
  Scenario: Create a new blog post
    Given I am logged in
    And I am on the create blog page
    When I fill in the blog title "My First UI Test Blog"
    And I fill in the blog content:
      """
      This is the content of my first blog post created through the UI.
      It covers important testing topics.
      """
    And I submit the blog form
    Then I should be redirected to the blog detail page
    And I should see the blog title "My First UI Test Blog"

  @ui-blog-create @negative
  Scenario: Cannot create blog without title
    Given I am logged in
    And I am on the create blog page
    When I fill in the blog content:
      """
      Content without a title should not be allowed.
      """
    And I submit the blog form
    Then I should see a title validation error
    And I should remain on the create blog page

  @ui-blog-create @guard
  Scenario: Unauthenticated user cannot access create page
    Given I am not logged in
    When I navigate to the create blog page directly
    Then I should be redirected to the login page

  @ui-blog-edit
  Scenario: Edit an existing blog post
    Given I am logged in
    And I have created a blog post "Blog to Edit"
    When I navigate to edit the blog
    And I update the blog title to "Edited Blog Title"
    And I submit the blog form
    Then I should see the updated blog title "Edited Blog Title"

  @ui-blog-edit @guard
  Scenario: Unauthenticated user cannot access edit page
    Given I am not logged in
    And there is a blog post in the system
    When I navigate to the edit blog page directly
    Then I should be redirected to the login page

  @ui-blog-delete
  Scenario: Delete a blog post from detail page
    Given I am logged in
    And I have created a blog post "Blog to Delete"
    When I navigate to the blog detail page
    And I click the delete button
    And I confirm the deletion
    Then I should be redirected to the blogs page
    And the blog "Blog to Delete" should no longer appear in the list
