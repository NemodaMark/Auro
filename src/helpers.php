<?php
function set_refresh_cookie($tokenValue,$expires) {
    setcookie(
        "refresh_token",
        json_encode($tokenValue),
        [
            "expires"  => $expires * 10,
            "httponly" => true,
            "secure"   => false,
            "samesite" => "Lax",
            "path"     => "/"
        ]
    );
}
function set_access_token($tokenValue)
{
    setcookie(
        "access_token",
        (string)$tokenValue,
        [
            "expires"  => time() + 60*60*24*365,
            "httponly" => true,
            "secure"   => false,
            "samesite" => "Lax",
            "path"     => "/"
        ]
    );
}
function clear_refresh_cookie() {
    setcookie("refresh_token", "", [
        "expires" => time() - 3600,
        "httponly" => true,
        "secure" => false,
        "samesite" => "Lax",
        "path" => "/"
    ]);
}
function clear_access_token()
{
    setcookie("access_token", "", [
        "expires" => time() - 3600,
        "httponly" => true,
        "secure" => false,
        "samesite" => "Lax",
        "path" => "/"
    ]);
}
