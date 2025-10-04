<?php
include 'db.php';

//capture payload 
$json = file_get_contents('php://input');
$data = json_decode($json, 1);

$sql = "DELETE FROM pasien WHERE `pasien`.`id` = " . $data['id'] . ";";
if (mysqli_query($conn, $sql)) {
    echo "Data berhasil dihapus";
} else {
    echo "Error: " . $sql . "<br>" . mysqli_error($conn);
}

mysqli_close($conn);
?>
