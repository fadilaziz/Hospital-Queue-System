<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

//capture payload 
$json = file_get_contents('php://input');
$data = json_decode($json, 1);

//validasi data
$err=false;
$msg='';

    if (!isset($data['nama_lengkap']) || $data['nama_lengkap'] == '') {
        $err = true;
        $msg .= "Nama lengkap wajib diisi!\n";
    }
    if (!isset($data['nik']) || $data['nik'] == '') {
        $err = true;
        $msg .= "NIK wajib diisi!\n";
    }
    if (!isset($data['jenis_kelamin']) || $data['jenis_kelamin'] == '') {
        $err = true;
        $msg .= "Jenis kelamin wajib diisi!\n";
    }
    if (!isset($data['tanggal_lahir']) || $data['tanggal_lahir'] == '') {
        $err = true;
        $msg .= "Tanggal lahir wajib diisi!\n";
    }
    if (!isset($data['alamat']) || $data['alamat'] == '') {
        $err = true;
        $msg .= "Alamat wajib diisi!\n";
    }

    if ($err) {
        die($msg);
    }

//koneksi ke database
include 'db.php';

if ($conn) {
    echo "";
    //insert database 
    $sql = "INSERT INTO `pasien`(`nama`, `nik`, `jenis_kelamin`, `alamat`, `tanggal_lahir`, `genderPhoto`) VALUES  ('".$data['nama_lengkap']."', '".$data['nik']."', '".$data['jenis_kelamin']."', '".$data['alamat']."', '".$data['tanggal_lahir']."', '".$data['photo']."')";
    if (mysqli_query($conn, $sql)) {
        echo "Data Berhasil Disimpan";
    } else {
        echo "Error: " . $sql . "<br>" . mysqli_error($conn);
    }
    // reset page
    mysqli_close($conn);
}
?>