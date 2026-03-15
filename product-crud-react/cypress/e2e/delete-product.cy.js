describe("Excluir Produto", () => {

  it("deve remover produto", () => {

    cy.visit("http://localhost:5173")

    cy.get('[data-testid="delete-product-button"]').first().click()

    cy.get('[data-testid="product-row"]').should("not.exist")

  })

})