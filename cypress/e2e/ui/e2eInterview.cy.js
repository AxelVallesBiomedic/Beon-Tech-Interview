describe("e2e Interview test", () => {

    it("Critical commerce flow - Happy path", () => {

        //login
        cy.visit("https://www.saucedemo.com/")
        cy.get("[data-test=username]").type("standard_user")
        cy.get("[data-test=password]").type("secret_sauce")
        cy.get("[data-test=login-button]").click()
        cy.url().should("include", "/inventory.html")

        //inventory page
        // data-test^= means any element that starts with the value of add-to-cart- and we are clicking on the first and last element
        cy.get('[data-test^="add-to-cart-"]').first().click();
        cy.get('[data-test^="add-to-cart-"]').last().click();
        cy.get('[data-test="shopping-cart-link"]').should('have.attr', 'aria-label', 'Cart, 2 items');

        //Cart Verification
        cy.get('[data-test="shopping-cart-link"]').click();
        cy.get('.cart_item').should('have.length', 2);
        
        //Checkout flow
        cy.get('[data-test="checkout"]').click();
        cy.get('[data-test="firstName"]').type("Axel");
        cy.get('[data-test="lastName"]').type("Castruita");
        cy.get('[data-test="postalCode"]').type("12345");
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview');

        //final verification
        cy.get('[data-test="finish"]').click();
        cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    })

    // Possible next steps:
    // Separate locators into a separate file for reusability in POM fashion
    // Wrap parts of the test into functions to support reusability and clean code

 });