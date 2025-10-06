$(document).ready(function() {
    const dropdownText = $('.bhashini-dropdown-btn-text').text().trim();
    const isMalayalam = dropdownText.startsWith('Malayalam');
    const isTamil = dropdownText.startsWith('Tamil');
    const isMarathi = dropdownText.startsWith('Marathi');
    const isAssamese = dropdownText.startsWith('Assamese');
    const isBengali = dropdownText.startsWith('Bengali');
    const isManipuri = dropdownText.startsWith('Manipuri');
    const isBodo = dropdownText.startsWith('Bodo');
    const isDogri = dropdownText.startsWith('Dogri');
    const isGoanKonkani = dropdownText.startsWith('Goan Konkani');
    const isGujarati = dropdownText.startsWith('Gujarati');
    const isKannada = dropdownText.startsWith('Kannada');
    const isMaithili = dropdownText.startsWith('Maithili');
    const isNepali = dropdownText.startsWith('Nepali');
    const isOdia = dropdownText.startsWith('Odia');
    const isPunjabi = dropdownText.startsWith('Punjabi');
    const isSanskrit = dropdownText.startsWith('Sanskrit');
    const isSantali = dropdownText.startsWith('Santali');
    const isTelugu = dropdownText.startsWith('Telugu');


    if (isMalayalam) {
        applyMalayalamStyles();
    } else if (isTamil) {
        applyTamilStyles();
    }
      else if (isMarathi) {
    	applyMarathiStyles();
    }
      else if (isAssamese) {
      	applyAssameseStyles();
    }
      else if (isBengali) {
       	applyBengaliStyles();
    }
      else if (isManipuri) {
         	applyManipuriStyles();
    }
      else if (isBodo) {
       	applyBodoStyles();
    }
      else if (isDogri) {
         	applyDogriStyles();
    }
      else if (isGoanKonkani) {
       	applyGoanKonkaniStyles();
    }
      else if (isGujarati) {
         	applyGujaratiStyles();
    }
      else if (isKannada) {
       	applyKannadaStyles();
    }
      else if (isMaithili) {
         	applyMaithiliStyles();
    }
      else if (isNepali) {
       	applyNepaliStyles();
    }
      else if (isOdia) {
       	applyOdiaStyles();
    }
      else if (isPunjabi) {
         	applyPunjabiStyles();
    }
      else if (isSanskrit) {
       	applySanskritStyles();
    }
      else if (isSantali) {
         	applySantaliStyles();
    }
      else if (isTelugu) {
       	applyTeluguStyles();
    }

    function applyTeluguStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applySantaliStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applySanskritStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applyPunjabiStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }

    function applyOdiaStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applyNepaliStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applyMaithiliStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    function applyKannadaStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 13px !important'; 
            }); 
        }  
               
    }


    function applyGujaratiStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }


    function applyGoanKonkaniStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }

    
    function applyDogriStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }

    
    function applyBodoStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }

    
    function applyManipuriStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }

    
    function applyBengaliStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 5% !important';
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 14px !important'; 
            }); 
        }  
               
    }
    
    
    function applyAssameseStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 3% !important';
            });
        
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();          
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 15px !important'; 
            }); 
        }  
               
    }
    
    
    function applyMarathiStyles(){
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 3% !important';
            });
    }
    
    function applyTamilStyles(){
       // setFontSize('#header li', '11px !important');
        $('.rate-content .btn-sbi').css({'width': '84%', 'margin-top': '0px !important'});
        $('.land_box .otherProd').css({'margin': '10px', 'padding': '5px'});
        $('.land_box .btn-sbi').css('width', '47%');
        setFontSize('.quick-link .nav-item .nav-link', '12.5px');
        setFontSize('.nav', '0.175rem !important'); 
        $('.rate-content h2').attr('style', function(i, style) {
            return (style || '') + 'font-size: 18px !important';
            });
        
        $('#header li').attr('style', function(i, style) {
            return (style || '') + 'font-size: 12px !important';
            }); 
        
        $('.for_other')[0].childNodes[3].remove();
       
        
        $('.quick-link .header').attr('style', function(i, style) {
            return (style || '') + 'margin-top: 15% !important'; 
            });
        
        const width = $(window).width();
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();
           // setInterestRateStyles();             
            $('.rates-interset .header').attr('style', function(i, style) {
                return (style || '') + 'font-size: 12px !important';
                });
         
            $('.quick-link').attr('style', function(i, style) {
                return (style || '') + 'margin-top: 10px !important';
                });
            
            $('ul.quickLink li a').attr('style', function(i, style) {
            return (style || '') + 'font-size: 12px !important'; 
            }); 

        }  
         
       // setInterestRateStyles();
        

    }

    function applyMalayalamStyles() {
        // General styles
        $('.nav-item').css('font-size', '10px');
        $('.rate-content .btn-sbi').css({'width': '84%', 'margin-top': '0px !important'});
        $('.header').css({'font-size': '11px', 'padding': '5px', 'margin-top': '0vw'});
        $('.malLangfs').css('line-height', '1.3');
        $('.btn-sbi').css('width', '180px');
        
               
        // Specific element styles
        setFontSize('.cstmcss .footer_area .footer_chg h6, .middle_inner_top_text p, .middle_inner_top_text h3, .inner_pg_bg .card-title', '14px');
        setFontSize('.services_text, #modalText p, .navbar li a, .sbi-acr-card-title, .rates-interset .header, .card-body a', '0.8rem');
        setFontSize('.quick-link .nav-item .nav-link', '11px');
        setFontSize('.sbi-acr-card-title', '12px', {'padding': '10px 20px'});
        setFontSize('.quick-link .header', '0.8rem');
        setFontSize('.otherProdIconTitle, .custombreadcrumb a', '12.5px');
        setFontSize('.rates-interset .header, .card .card-img-overlay .button_loan', '12.5px !important');
        $('.rate-content h2').attr('style', function(i, style) {
            return (style || '') + 'font-size: 18px !important';
            });
        // Responsive styles
        checkWidth();
        $(window).resize(checkWidth);
    }

    function setFontSize(selector, size, additionalStyles = {}) {
        $(selector).css({'font-size': size, ...additionalStyles});
    }

    function checkWidth() {
        const width = $(window).width();
        if (width <= 767) {
            $('.m_topnav a').css('font-size', '9px');
            $('.featureDesp h3').attr('style', function(i, style) {
                return (style || '') + 'font-size: 13px !important';
                });
            $('.language-entry-long-text').attr('style', function(i, style) {
                return (style || '') + 'margin-left: 5px !important';
                });
        } 
        if (width <= 768) {
            $('.land_box .btn-sbi').css('width', '71%');
            $('.custombreadcrumb a').css('font-size', '2w');
            setFontSize('.otherProdIconTitle, .custombreadcrumb a', '13px');
            $('.language-entry-long-text').attr('style', function(i, style) {
                return (style || '') + 'margin-left: 5px !important';
                });
        }  
        
        if (width <= 388 ) {
             
            $('#header li').attr('style', function(i, style) {
                return (style || '') + 'padding: 0 0px !important';
                });
            $('.language-entry-long-text').attr('style', function(i, style) {
                return (style || '') + 'margin-left: 5px !important';
                });
            
            
        }  
       
        
        if (width >= 1641 && width <= 1920) {
            setResponsiveStyles();
            setInterestRateStyles();
            setFontSize('.otherProdIconTitle, .custombreadcrumb a', '13px');
            $('.otherProdHeading').attr('style', function(i, style) {
                return (style || '') + 'font-size: 12px !important';
                });

        }  
    }

    function setResponsiveStyles() {
        setFontSize('.header.malLangheader, .services_text', '11px');
        setFontSize('.malLangfs > h6', '12.5px');
        setFontSize('.card .card-img-overlay .button_loan', '9.5px !important');
         
        setFontSize('.Search_links li a, .Search_links li a.active, .dash_search, .dropdown-submenu a, .featureMenu li a, .middle_inner_top_text, .footer_links, .import-sbi, .best_view p, .featureList li.cont-text-li, .sbi-acr-card-title, .announce p, .card-body a, .services_text, .featureDesp h3, .dropdown-menu h3, .featureDesp p, .featureDesp span, .featureDesp h6', '12.5px');
         
         
        $('.land_box .btn-sbi').css('width', '45%');
       
    }

    function setInterestRateStyles() {
        $('.rates-interset .header, .card .card-img-overlay .button_loan').css({'font-size': '12.5px !important'});
        $('.malLangheader').attr('style', function(i, style) {
         return (style || '') + 'font-size: 12.5px !important;margin-top:0px !important';
         });
         
         $('#rate-picker option').attr('style', function(i, style) {
         return (style || '') + 'font-size: 12.5px !important';
         });
         $('.rate-content p').attr('style', function(i, style) {
         return (style || '') + 'font-size: 12px !important;margin-bottom:5px !important';
         });
        
         $('.Mbheaderh2').attr('style', function(i, style) {
         return (style || '') + 'font-size: 14px !important';
         });
                
    }
});