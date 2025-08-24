$('#cantidad, #precio').on('input', function() {
    var cantidad = Number($('#cantidad').val());
    var precio = Number($('#precio').val());
    if(!isNaN(cantidad) && !isNaN(precio)){
        $('#totalVenta').val(cantidad * precio);
    } else {
        $('#totalVenta').val('');
    }
});

