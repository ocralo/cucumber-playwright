Feature: Is it Friday yet?
  Everybody wants to know when it's Friday

  Scenario Outline: Today is or is not Friday
    Given today is "<day>"
    Given the time is "<time>"
    When I ask whether it's Friday yet
    And the time is "<time>"
    Then I should be told "<answer>"
    And I close the application

    Examples:
      | day            | time  | answer |
      | Friday         | 12:00 | TGIF   |
      | Sunday         | 14:00 | Nope   |
      | anything else! | 09:00 | Nope   |
