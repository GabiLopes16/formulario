function telefonemask()
        {
        var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0] != undefined)
                {                   
                    document.getElementById("telefone").value = "(" + tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }          

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }

        function mascara_cep()
        { var cep_formatado = document.getElementById("cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }


            
        }       

        function mascara_cpf(){
            var cpf_formatado = document.getElementById("cpf").value
            if (cpf_formatado [3] !=".") {
                if (cpf_formatado[3] != undefined)
                 {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,3) +"."+cpf_formatado[3]
                }
                    
                 }

                 if (cpf_formatado [7] !="." ) {
                    if (cpf_formatado[7] != undefined)
                        {
                           document.getElementById("cpf").value=cpf_formatado.slice(0,7) +"."+cpf_formatado[7]
                       }
                     }
                     if (cpf_formatado [11] !="-" ) {
                        if (cpf_formatado[11] != undefined)
                            {
                               document.getElementById("cpf").value=cpf_formatado.slice(0,11) +"-"+cpf_formatado[11]
                           }
                         

                 }
           }


           function mascara_cnpj() {
            var cnpj_formatado = document.getElementById("cnpj").value
            if (cnpj_formatado [2] !=".") {
                if (cnpj_formatado[2] != undefined)
               {
                document.getElementById("cnpj").value=cnpj_formatado.slice(0,2) +"."+cnpj_formatado[2] 
                }
            }

            if (cnpj_formatado [6] !=".") {
                if (cnpj_formatado[6] != undefined)
               {
                document.getElementById("cnpj").value=cnpj_formatado.slice(0,6) +"."+cnpj_formatado[6] 
                }
            }

            if (cnpj_formatado [10] !=".") {
                if (cnpj_formatado[10] != undefined)
               {
                document.getElementById("cnpj").value=cnpj_formatado.slice(0,10) +"."+cnpj_formatado[10] 
                }
            }
    
            if (cnpj_formatado [14] !="/") {
                if (cnpj_formatado[14] != undefined)
               {
                document.getElementById("cnpj").value=cnpj_formatado.slice(0,14) +"/"+cnpj_formatado[14] 
                }
            }

            if (cnpj_formatado [19] !="-") {
                if (cnpj_formatado[19] != undefined)
               {
                document.getElementById("cnpj").value=cnpj_formatado.slice(0,19) +"-"+cnpj_formatado[19] 
                }
            }
           }


           function mascara_codigo () {
            var codigo_formatado = document.getElementById("codigo").value
            if (codigo_formatado [2] !="_") {
                if (codigo_formatado[2] != undefined)
               {
                document.getElementById("codigo").value=codigo_formatado.slice(0,2) +"_"+codigo_formatado[2] 
                }
            }
            if (codigo_formatado [5] !="/") {
                if (codigo_formatado[5] != undefined)
               {
                document.getElementById("codigo").value=codigo_formatado.slice(0,5) +"/"+codigo_formatado[5] 
                }
           }

           if (codigo_formatado [6] !="/") {
            if (codigo_formatado[6] != undefined)
           {
            document.getElementById("codigo").value=codigo_formatado.slice(0,6) +"/"+codigo_formatado[6] 
            }
       }

       if (codigo_formatado [10] !="-") {
        if (codigo_formatado[10] != undefined)
       {
        document.getElementById("codigo").value=codigo_formatado.slice(0,10) +"-"+codigo_formatado[10] 
        }
    }

    
    if (codigo_formatado [14] !=".") {
        if (codigo_formatado[14] != undefined)
       {
        document.getElementById("codigo").value=codigo_formatado.slice(0,14) +"."+codigo_formatado[14] 
        }
        }

        if (codigo_formatado [15] !="9") {
            if (codigo_formatado[15] != undefined)
           {
            document.getElementById("codigo").value=codigo_formatado.slice(0,15) +"9"+codigo_formatado[15] 
            }
    }
    if (codigo_formatado [16] !=".") {
        if (codigo_formatado[16] != undefined)
       {
        document.getElementById("codigo").value=codigo_formatado.slice(0,16) +"."+codigo_formatado[16] 
        }
        }
}   

document.getElementById("botao").addEventListener("click", function(event) {
    event.preventDefault(); // impede envio real do formulário
  
    // mostra o modal
    const modal = document.getElementById("modal");
    modal.style.display = "block";
  
    // fecha ao clicar no X
    document.querySelector(".fechar").onclick = function() {
      modal.style.display = "none";
    }
  
    // fecha ao clicar fora da caixa
    window.onclick = function(event) {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    }
  });