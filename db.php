<?php
$host='localhost';
$user='root';
$pass='';
$db='Sitri';

$conn = mysqli_connect($host,$user,$pass,$db);
if ($conn) {
    echo "Koneksi Berhasil";
}
?>