Feature: GreenKart product order

  Scenario: Increase quantity and add product to cart
    Given I open the GreenKart page
    When I add "Cucumber - 1 Kg" with quantity 4
    And I add "Brocolli - 1 Kg" with quantity 2
    And I add "Almonds - 1/4 Kg" with quantity 1
    Then The cart should have 3 unique items
    And place order successfully
    And I select country as "India" and proceed to payment
    And agree to terms and conditions
    And click on proceed button
    Then I should see order confirmation message


