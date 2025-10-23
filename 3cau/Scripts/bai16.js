$(document).ready(function () {
  $("#Add_Row").click(function () {
    const newStudent = {
      name: $("#name").val(),
      email: $("#email").val(),
      datepicker: $("#datepicker").val(),
      studying: true
    };

    // ✅ Thêm sinh viên vào bảng
    $("#tbody").append(`
      <tr>
        <td>${newStudent.name}</td>
        <td>${newStudent.email}</td>
        <td>${newStudent.datepicker}</td>
      </tr>
    `);
  });

  $("#delete_row").click(function () {
  
    $("#tbody").empty();
  });
});
