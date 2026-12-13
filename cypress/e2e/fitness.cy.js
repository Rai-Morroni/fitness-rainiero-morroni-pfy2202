/* global describe, it, cy, beforeEach */

// Prueba el recorrido real del usuario contra REST y GraphQL simulados.
describe('UnderFit PFY - Pruebas E2E con MSW (REST + GraphQL)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Lista los entrenamientos desde REST mock y filtra por categoría y búsqueda', () => {
    cy.get('[data-testid="lista-entrenamientos"]').should('be.visible');
    cy.contains('All Day Training').should('be.visible');
    cy.contains('Under Combat').should('be.visible');

    // Filtrar por categoría Cardio
    cy.get('[data-testid="filtro-cardio"]').click();
    cy.contains('HIIT Cardio Explosivo').should('be.visible');
    cy.contains('All Day Training').should('not.exist');

    // Volver a Todas y usar el buscador
    cy.get('[data-testid="filtro-todas"]').click();
    cy.get('[data-testid="input-busqueda"]').type('Combat');
    cy.contains('Under Combat').should('be.visible');
    cy.contains('HIIT Cardio Explosivo').should('not.exist');
  });

  it('2. Navega al detalle, carga ejercicios y calorías desde GraphQL y marca un ejercicio completado', () => {
    cy.get('[data-testid="btn-ver-detalle-1"]').click();

    cy.url().should('include', '/entrenamientos/1');
    cy.contains('All Day Training').should('be.visible');
    cy.get('[data-testid="calorias-quemadas"]').should('contain', '540 kcal');
    cy.get('[data-testid="progreso-ejercicios"]').should('contain', '0 de 4 completados');

    // Marcar el primer ejercicio como completado
    cy.get('[data-testid="ejercicio-e1"] input[type="checkbox"]').check();
    cy.get('[data-testid="progreso-ejercicios"]').should('contain', '1 de 4 completados');
    cy.get('[data-testid="ejercicio-e1"]').should('contain', 'Completado');
  });

  it('3. Registra un nuevo entrenamiento mediante el formulario y lo muestra en el listado', () => {
    cy.get('[data-testid="btn-toggle-formulario"]').click();
    cy.get('[data-testid="form-nuevo-entrenamiento"]').should('be.visible');

    cy.get('[data-testid="input-titulo"]').type('Circuito Full Body E2E');
    cy.get('[data-testid="input-duracion"]').clear().type('45 min');
    cy.get('[data-testid="select-categoria"]').select('Funcional');
    cy.get('[data-testid="input-descripcion"]').type('Entrenamiento de cuerpo completo');
    cy.get('[data-testid="btn-guardar-entrenamiento"]').click();

    cy.contains('Circuito Full Body E2E').should('be.visible');
    cy.contains('45 min').should('be.visible');
  });

  it('4. Maneja una ruta inexistente (404) y permite volver al inicio', () => {
    cy.visit('/ruta-inexistente');

    cy.contains('404').should('be.visible');
    cy.contains('La página que buscas no existe.').should('be.visible');
    cy.contains('Volver al inicio').click();

    cy.url().should('eq', 'http://localhost:5173/');
    cy.get('[data-testid="lista-entrenamientos"]').should('be.visible');
  });
});