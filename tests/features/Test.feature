Feature: DemoQA

  @login
  Scenario Outline: Login exitoso con credenciales válidas
    Given El usuario navega a la pagina de inicio de sesión
    When ingresa un nombre de usuario "<Username>" y una contraseña "<Password>"
    And hace clic en el botón de inicio de sesión
    Then Inicia sesión exitosamente

    Examples:
      | Username | Password |
      | arialdys | Test123* |

  @login-fail
  Scenario Outline: Login fallido con credenciales inválidas
    Given El usuario navega a la pagina de inicio de sesión
    When ingresa un nombre de usuario "<Username>" y una contraseña "<Password>"
    And hace clic en el botón de inicio de sesión
    Then No inicia sesión y muestra un mensaje de error

    Examples:
      | Username | Password             |
      | 12345678 | ContraseñaIncorrecta |

  @keywords
  Scenario: Búsqueda de libro por palabra clave
    Given El usuario está logueado y visualiza la seccion de libros
    When busca una palabra clave "<Keyword>" en la barra de búsqueda
    Then Muestra los resultados de búsqueda relacionados con la palabra clave

    Examples:
      | Keyword            |
      | PalabraInexistente |

  @keyword-fail
  Scenario: Búsqueda de libro por palabra clave no existente
    Given El usuario está logueado y visualiza la seccion de libros
    When busca una palabra clave "<Keyword>" en la barra de búsqueda
    Then No muestra resultados y muestra un mensaje de error

    Examples:
      | Keyword            |
      | PalabraInexistente |


