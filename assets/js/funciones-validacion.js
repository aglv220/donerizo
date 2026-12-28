function numeros_decimales(e) {

  especiales = [8, 9, 37, 39, 46];
  numeros = "0123456789.";

  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();

  tecla_especial = false
  for (var i in especiales) {
    if (key == especiales[i]) { tecla_especial = true; break; }
  }

  if (numeros.indexOf(tecla) == -1 && !tecla_especial)
    return false;
}

function solo_numeros_int(e) {
  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();
  numeros = "0123456789";
  if (numeros.indexOf(tecla) == -1) { //a
    return false;
  }
}

function solo_texto(e) {
  especiales = [32];
  key = e.keyCode || e.which;
  tecla_especial = false;
  for (var i in especiales) {
    if (key == especiales[i]) {
      tecla_especial = true; break;
    } else if (key > 96 && key < 123) {//alt + 97 = a 
      //LETRAS MINUSCULAS
      tecla_especial = true; break;
    } else if (key > 64 && key < 91) { // alt + 65 = A 
      //LETRAS MAYUSCULAS
      tecla_especial = true; break;
    }
  }
  if (!tecla_especial)
    return false;
}

function solo_texto_numeros(e) {
  key = e.keyCode || e.which;
  tecla = String.fromCharCode(key).toLowerCase();
  especiales = [32, 209, 241, 225, 233, 237, 243, 250, 193, 201, 205, 211, 218];
  caracteres = ["%"];
  numeros = "0123456789";
  tecla_especial = false;
  if (caracteres.indexOf(tecla) == -1) {
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true; break;
      } else if (key > 96 && key < 123) {
        //LETRAS MINUSCULAS
        tecla_especial = true; break;
      } else if (key > 64 && key < 91) {
        //LETRAS MAYUSCULAS
        tecla_especial = true; break;
      }
    }
  }
  if (numeros.indexOf(tecla) == -1 && !tecla_especial)
    return false;
}

function validarlogin(e) {
  tecla = (document.all) ? e.keyCode : e.which;
  especiales = [13, 8, 9, 32, 37, 39, 46];
  carac_espec = [45, 95, 33, 35, 36, 37, 38, 42, 64];
  caracteres = ["°", "/", "(", ")", "=", "¡", "'", '"', "¿", "?", "´", "+", "¨", "{", "}", "[", "]", ".", ",", ";", ":"];
  tecla_k = String.fromCharCode(tecla).toLowerCase();
  if (carac_espec.indexOf(tecla) == -1) {
    if (caracteres.indexOf(tecla_k) == -1) {
      for (var i in especiales) {
        if (tecla == especiales[i]) {
          tecla_especial = true; break;
        } else if (tecla > 96 && tecla < 123) {
          //LETRAS MINUSCULAS
          tecla_especial = true; break;
        } else if (tecla > 64 && tecla < 91) {
          //LETRAS MAYUSCULAS
          tecla_especial = true; break;
        } else if (tecla > 47 && tecla < 58) {
          //NUMEROS
          tecla_especial = true; break;
        } else {
          tecla_especial = false; break;
        }
      }
      return tecla_especial;
      //if(tecla==32) return false;
    } else {
      return false;
    }
  } else {
    return true;
  }
}

function validar_usuario(e) {
  tecla = (document.all) ? e.keyCode : e.which;
  especiales = [8, 9, 32, 37, 39, 46];
  caracteres = ["@", "%", "°", "!", "#", "$", "%", "&", "/", "(", ")", "=", "?", "¡", "'", '"', "¿", "´", "+", "¨", "*", "{", "}", "[", "]", ",", ";", ":"];
  tecla_k = String.fromCharCode(tecla).toLowerCase();
  if (caracteres.indexOf(tecla_k) == -1) {
    for (var i in especiales) {
      if (tecla == especiales[i]) {
        tecla_especial = true; break;
      } else if (tecla > 96 && tecla < 123) {
        //LETRAS MINUSCULAS
        tecla_especial = true; break;
      } else if (tecla > 47 && tecla < 58) {
        //NUMEROS
        tecla_especial = true; break;
      } else if (tecla == 45 || tecla == 46 || tecla == 95) {
        //GUION ABAJO
        tecla_especial = true; break;
      } else {
        tecla_especial = false; break;
      }
    }
    return tecla_especial;
    //if(tecla==32) return false;
  } else {
    return false;
  }
}

function validar_password(e) {
  tecla = (document.all) ? e.keyCode : e.which;
  especiales = [8, 9, 37, 39, 46];
  caracteres = ["@", "%", "°", "!", "#", "$", "%", "&", "/", "(", ")", "=", "?", "¡", "'", '"', "¿", "´", "+", "¨", "*", "{", "}", "[", "]", ",", ";", ":"];
  tecla_k = String.fromCharCode(tecla).toLowerCase();
  if (caracteres.indexOf(tecla_k) == -1) {
    for (var i in especiales) {
      if (tecla == especiales[i]) {
        tecla_especial = true; break;
      } else if (tecla > 96 && tecla < 123) {
        // LETRAS MINUSCULAS
        tecla_especial = true; break;
      } else if (tecla > 64 && tecla < 91) {
        // LETRAS MAYUSCULAS
        tecla_especial = true; break;
      } else if (tecla > 47 && tecla < 58) {
        // NUMEROS
        tecla_especial = true; break;
      } else if (tecla == 45 || tecla == 46 || tecla == 95) {
        // GUION ABAJO / PUNTO / GUION MEDIO
        tecla_especial = true; break;
      } else {
        tecla_especial = false; break;
      }
    }
    return tecla_especial;
  } else {
    return false;
  }
}

function validar_correo(e) {
  tecla = (document.all) ? e.keyCode : e.which;
  especiales = [8, 9, 37, 39, 46, 64];
  tecla_k = String.fromCharCode(tecla).toLowerCase();
  for (var i in especiales) {
    if (tecla == especiales[i] || tecla_k == "@") {
      tecla_especial = true; break;
    } else if (tecla > 64 && tecla < 91) {
      // LETRAS MAYUSCULAS
      tecla_especial = true; break;
    } else if (tecla > 96 && tecla < 123) {
      // LETRAS MINUSCULAS
      tecla_especial = true; break;
    } else if (tecla > 47 && tecla < 58) {
      // NUMEROS
      tecla_especial = true; break;
    } else if (tecla == 45 || tecla == 46 || tecla == 95) {
      // GUION ABAJO / PUNTO / GUION MEDIO
      tecla_especial = true; break;
    } else {
      tecla_especial = false; break;
    }
  }
  return tecla_especial;
}

/*function validar_correo(event) {
  if (
    ((event.which != 46 || (event.which == 46 && $(this).val() == '')) ||
    $(this).val().indexOf('.') != -1) &&
    ((event.which != 64 || (event.which == 64 && $(this).val() == '')) ||
    $(this).val().indexOf('@') != -1)
    && (event.which < 97 || event.which > 122) // SOLO MINUSCULAS
    && (event.which < 48 || event.which > 57)) // SOLO NUMEROS
  {
    event.preventDefault();
  }
}*/

function lettersWhitesSpace(e) {
  if (e.shiftKey || e.ctrlKey || e.altKey) {
    e.preventDefault();
  } else {
    var key = e.keyCode;
    if (!((key == 8) || (key == 9) || (key == 32) || (key == 46) || (key >= 35 && key <= 40) || (key >= 65 && key <= 90) || (key == 192))) {
      e.preventDefault();
    }
  }
}

function noWhitesSpace(e) {
  //if (e.shiftKey || e.ctrlKey || e.altKey) {
  if (e.ctrlKey || e.altKey) {
    e.preventDefault();
  } else {
    var key = e.keyCode;
    if (key == 32) {
      e.preventDefault();
    }
  }
}