Feature: Book a cinema seat
  Background:
    Given I open the cinema page
    Given I choose a session Micky Mouse

  Scenario: Select the VIP seat "Микки маус"
    When I select the VIP seat
    And I click the book button
    Then I see the name of seance "Микки маус"

  Scenario: Select the regular seat "Микки маус"
    When I select the regular seat
    And I click the book button
    Then I see the name of seance "Микки маус"

  Scenario: Attempt to book an occupied seat 2/8
    When I select the occupied seat
    And I click the book button
    Then I see the error message that contains "Selector is not clickable"

  Scenario: Retry booking a seat 1/4
    When I select the regular seat for retry booking
    And I click the book button
    And I get a booking code
    When I reopen the cinema page
    And I choose a session Micky Mouse
    And I select the same regular seat again
    And I re-click the book button
    Then I see the error message that contains "Selector is not clickables"