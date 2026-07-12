Feature: Blog Management
  As a registered blogger
  I want to create, read, update, search, and delete blog posts
  So that I can share my knowledge with the community

  Background:
    Given I am an authenticated blogger

  # ── CRUD Lifecycle ──

  @blogs @crud
  Scenario: Create a new blog post
    When I create a blog with title "Getting Started with Playwright" and content:
      """
      Playwright is not just for browser testing — it has first-class support
      for API testing too. In this post we explore request contexts and fixtures.
      """
    Then I should receive a 201 status code
    And the blog response should have title "Getting Started with Playwright"
    And the blog response should have a valid id
    And the blog response should have a creation date

  @blogs @crud
  Scenario: Read a blog post by id
    Given I have created a blog with title "Read Test Blog" and content "Content for read test"
    When I fetch the blog by its id
    Then I should receive a 200 status code
    And the blog response should have title "Read Test Blog"
    And the blog response should include an empty comments list

  @blogs @crud
  Scenario: Update a blog post
    Given I have created a blog with title "Original Title" and content "Original content"
    When I update the blog with title "Updated Title" and content "Updated content with more detail"
    Then I should receive a 200 status code
    And the blog response should have title "Updated Title"
    And the blog response should contain content "Updated content with more detail"

  @blogs @crud
  Scenario: Verify update persists after re-fetch
    Given I have created a blog with title "Before Update" and content "Old"
    And I update the blog with title "After Update" and content "New"
    When I fetch the blog by its id
    Then the blog response should have title "After Update"

  @blogs @crud
  Scenario: Delete a blog post
    Given I have created a blog with title "Delete Me" and content "To be deleted"
    When I delete the blog
    Then I should receive a 204 status code

  @blogs @crud
  Scenario: Deleted blog returns 404
    Given I have created a blog with title "Gone Blog" and content "Will vanish"
    And I delete the blog
    When I fetch the blog by its id
    Then I should receive a 404 status code

  # ── Listing ──

  @blogs @listing
  Scenario: List all blogs
    Given I have created the following blogs:
      | title                          | content                            |
      | Understanding REST APIs        | REST API fundamentals explained    |
      | JWT Authentication Deep Dive   | Deep dive into JWT tokens          |
      | Building Microservices         | Microservices architecture guide   |
    When I fetch all blogs
    Then I should receive a 200 status code
    And the response should be a list with at least 3 blogs

  @blogs @listing
  Scenario: List blogs by my username
    Given I have created a blog with title "My Personal Post" and content "Personal content"
    When I fetch blogs by my username
    Then I should receive a 200 status code
    And the response should be a non-empty list
    And every blog should have a title and content

  # ── Search ──

  @blogs @search
  Scenario: Search blogs by keyword in title
    Given I have created a blog with title "GraphQL vs REST Comparison" and content "Comparing API paradigms"
    When I search blogs with keyword "GraphQL"
    Then I should receive a 200 status code
    And the search results should contain a blog matching "GraphQL"

  @blogs @search
  Scenario: Search blogs by keyword in content
    Given I have created a blog with title "API Paradigms" and content "Exploring GraphQL and REST paradigms in depth"
    When I search blogs with keyword "paradigms"
    Then I should receive a 200 status code
    And the response should be a non-empty list

  @blogs @search
  Scenario: Search returns empty for non-matching keyword
    When I search blogs with keyword "xyznonexistentkeyword999"
    Then I should receive a 200 status code
    And the response should be an empty list

  @blogs @search @negative
  Scenario: Search rejects missing query parameter
    When I search blogs without a keyword
    Then I should receive a 400 status code

  # ── Pagination ──

  @blogs @pagination
  Scenario: Get first page of blogs
    Given I have created 5 blogs for pagination
    When I fetch blogs page 0 with size 2
    Then I should receive a 200 status code
    And the paged response should have at most 2 items
    And the paged response page number should be 0
    And the paged response should be the first page

  @blogs @pagination
  Scenario: Get second page of blogs
    Given I have created 5 blogs for pagination
    When I fetch blogs page 1 with size 2
    Then I should receive a 200 status code
    And the paged response page number should be 1
    And the paged response should not be the first page

  @blogs @pagination
  Scenario: Out of range page returns empty content
    When I fetch blogs page 9999 with size 10
    Then I should receive a 200 status code
    And the paged response should have 0 items
    And the paged response should be empty

  # ── Validation & Error Handling ──

  @blogs @validation @negative
  Scenario: Reject blog with empty title
    When I create a blog with title "" and content "Content without title"
    Then I should receive a 400 status code

  @blogs @validation @negative
  Scenario: Reject blog with empty content
    When I create a blog with title "Title without content" and content ""
    Then I should receive a 400 status code

  @blogs @validation @negative
  Scenario: Fetch non-existent blog returns 404
    When I fetch blog with id 999999
    Then I should receive a 404 status code

  @blogs @validation @negative
  Scenario: Update non-existent blog returns 404
    When I update blog with id 999999 with title "Ghost" and content "Does not exist"
    Then I should receive a 404 status code

  @blogs @validation @negative
  Scenario: Delete non-existent blog returns 404
    When I delete blog with id 999999
    Then I should receive a 404 status code
