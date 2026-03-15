describe("Criar Produto", () => {

  it("deve criar um produto", () => {

    cy.visit("http://localhost:5173")

    cy.get('[data-testid="create-product-button"]').click()

    cy.get('[data-testid="product-name-input"]').type("Notebook")
    cy.get('[data-testid="product-price-input"]').type("5000")
    cy.get('[data-testid="product-category-input"]').type("Eletronico")

    cy.get('[data-testid="save-product-button"]').click()

    cy.contains("Notebook")
    cy.contains("5000")
    cy.contains("Eletronico")

  })

})