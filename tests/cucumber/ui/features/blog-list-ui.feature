@ui @blogs
Feature: UI Blog Listing
  As a visitor
  I want to browse blogs on the platform
  So that I can read interesting content

  @ui-blog-list
  Scenario: View the blog listing page
    Given I am on the blogs page
    Then I should see the page heading "All Blogs"
    And the page should display a list of blog cards or an empty state message

  @ui-blog-list
  Scenario: Blog cards display title and summary
    Given there are blogs in the system
    And I am on the blogs page
    Then each blog card should display a title
    And each blog card should display a content preview

  @ui-blog-list @pagination
  Scenario: Navigate through paginated blog list
    Given there are multiple pages of blogs
    And I am on the blogs page
    When I click the next page button
    Then I should see a different set of blog cards
    And the pagination indicator should update

  @ui-blog-search
  Scenario: Search for blogs by keyword
    Given there are blogs in the system
    And I am on the blogs page
    When I enter "Playwright" in the search field
    And I trigger the search
    Then the blog list should show results matching "Playwright"

  @ui-blog-search
  Scenario: Search with no results
    Given I am on the blogs page
    When I enter "xyznonexistentkeyword" in the search field
    And I trigger the search
    Then I should see a no-results message
