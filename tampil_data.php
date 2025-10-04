<?php

include 'db.php'; 

header('Content-Type: application/json');

$data = [];


$sql = "SELECT * FROM pasien";
$result = mysqli_query($conn, $sql);


if ($result && mysqli_num_rows($result) > 0) {
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
}
echo json_encode($data);


?>          