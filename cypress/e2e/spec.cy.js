import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { CollaboratorPage } from "../pages/CollaboratorPage";

describe("Prueba de Navegación, login y creación de colaborador", () => {
  it("Debe esperar la carga de la página, hacer realHover y verificar el submenú", () => {
    cy.visit(LoginPage.url);
    cy.get(LoginPage.userInput).type("adminprueba1@yopmail.com");
    cy.get(LoginPage.passwordInput).type("123456");
    cy.get(LoginPage.submitButton).click();

    cy.get(DashboardPage.organizationModule, { timeout: 25000 }).should(
      "be.visible"
    );

    cy.get(DashboardPage.organizationModule).realHover();

    cy.wait(1000);

    cy.get(DashboardPage.submenuContainer).should("be.visible");

    cy.get(DashboardPage.submenuContainer)
      .contains(DashboardPage.organigramaOption, "Organigrama")
      .should("be.visible");

    cy.get(DashboardPage.submenuContainer)
      .contains(DashboardPage.listadoOption, "Listado")
      .should("be.visible");

    cy.get(DashboardPage.submenuContainer)
      .find(DashboardPage.listadoOption)
      .contains("Listado")
      .click();

    cy.contains("button", "+ Añadir colaborador", { timeout: 10000 })
      .should("be.visible")
      .click();

    cy.get(CollaboratorPage.nameInput).type("Pedro");

    cy.get(CollaboratorPage.lastNameInput).type("Lopez");

    cy.get(CollaboratorPage.dniInput).type("12345678");

    cy.get(CollaboratorPage.dayBirthdaySelect).click();

    cy.get('li[data-value="23"]').scrollIntoView().click();

    cy.get(CollaboratorPage.monthBirthdaySelect).click();
    cy.get('li[data-value="9"]').scrollIntoView().click({ force: true });

    cy.get(CollaboratorPage.yearBirthdaySelect).click();
    cy.get('li[data-value="1999"]').scrollIntoView().click({ force: true });

    cy.get(CollaboratorPage.genderSelect)
      .siblings('div[role="combobox"]')
      .click();

    cy.get('li[data-value="Masculino"]').click({ force: true });

    cy.get(CollaboratorPage.locationInput).type("Buenos Aires");

    cy.contains("label", /estado civil/i)
      .parent()
      .find('div[role="combobox"]')
      .click();

    cy.get('li[data-value="soltero"]').click({ force: true });

    cy.get(CollaboratorPage.phoneInput).type("987654321");

    cy.contains("button", "Cambiar Imagen").click();
    cy.get(CollaboratorPage.fileInput).selectFile(
      "cypress/fixtures/descarga.jpg",
      {
        force: true,
      }
    );

    cy.contains(/área|departamento|sección|area|zona/i)
      .parent()
      .find('[role="combobox"]')
      .click();
    cy.get('li[data-value="0"]').click({ force: true });

    cy.get(CollaboratorPage.otherAreaInput).type("Mi área personalizada");

    cy.contains("label", "Puesto")
      .parent()
      .find('div[role="combobox"]')
      .click();

    cy.get('li[data-value="0"]').click({ force: true });

    cy.get(CollaboratorPage.otherPositionInput).type("Mi puesto personalizado");

    cy.get(CollaboratorPage.categorySelect)
      .parent()
      .find('[role="combobox"]')
      .click();

    cy.contains('li[role="option"]', "Categoría 3").click({ force: true });

    cy.get(CollaboratorPage.salaryInput).type("50000");

    cy.get(CollaboratorPage.salaryBaseInput).type("50000");

    cy.get(CollaboratorPage.emailCorpInput).type(
      "troukuxopouva-2322@yopmail.com"
    );

    cy.get(CollaboratorPage.codeInput).type("ABC123");

    cy.get(CollaboratorPage.dayDateStartSelect).click();

    cy.get('li[role="option"]').contains("4").scrollIntoView().click();

    cy.get(CollaboratorPage.monthDateStartSelect).click();

    cy.get('li[data-value="6"]').scrollIntoView().click();

    cy.get(CollaboratorPage.yearDateStartSelect).click();

    cy.get('li[data-value="2020"]').scrollIntoView().click();

    cy.get(CollaboratorPage.phoneOfficeInput).type("123456789");

    cy.get(CollaboratorPage.phoneOfficeExtensionInput).type("123");

    cy.get(CollaboratorPage.extraField0).type("Valor");

    cy.get(CollaboratorPage.extraField1).type("Valor 2");

    cy.get(CollaboratorPage.extraField2).type("Valor  3");

    cy.get(CollaboratorPage.extraField3).type("Valor 4");

    cy.get(CollaboratorPage.saveButton).should("not.be.disabled").click();

    cy.contains(/usuario creado|colaborador creado|éxito/i, {
      timeout: 10000,
    }).should("be.visible");
  });
});
