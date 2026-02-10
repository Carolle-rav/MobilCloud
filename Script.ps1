# Charger le service account
$sa = Get-Content "C:\Users\Fanilo-Hasina\Downloads\auth-notif-ef20f-firebase-adminsdk-fbsvc-c6a67835d9.json" | ConvertFrom-Json

# Convertir la clé privée en bytes
$privateKeyPem = $sa.private_key
$privateKeyPem = $privateKeyPem -replace "-----BEGIN PRIVATE KEY-----","" -replace "-----END PRIVATE KEY-----","" -replace "`r`n",""
$privateKeyBytes = [Convert]::FromBase64String($privateKeyPem)

# Créer un objet RSA
$rsa = [System.Security.Cryptography.RSA]::Create()
$rsa.ImportPkcs8PrivateKey($privateKeyBytes, [ref]0)

# JWT Header & Payload
$header = @{ alg="RS256"; typ="JWT" } | ConvertTo-Json -Compress
$now = [int][double]::Parse((Get-Date -UFormat %s))
$payload = @{
    iss   = $sa.client_email
    scope = "https://www.googleapis.com/auth/firebase.messaging"
    aud   = "https://oauth2.googleapis.com/token"
    iat   = $now
    exp   = $now + 3600
} | ConvertTo-Json -Compress

# Fonction pour base64url
function Base64UrlEncode($input) {
    return [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($input)) -replace '\+','-' -replace '/','_' -replace '=+$',''
}

$headerEncoded = Base64UrlEncode $header
$payloadEncoded = Base64UrlEncode $payload
$unsignedToken = "$headerEncoded.$payloadEncoded"

# Signer avec RS256
$sha256 = [System.Security.Cryptography.SHA256]::Create()
$signatureBytes = $rsa.SignData([System.Text.Encoding]::UTF8.GetBytes($unsignedToken), [System.Security.Cryptography.HashAlgorithmName]::SHA256, [System.Security.Cryptography.RSASignaturePadding]::Pkcs1)
$signatureEncoded = [Convert]::ToBase64String($signatureBytes) -replace '\+','-' -replace '/','_' -replace '=+$',''

$jwt = "$unsignedToken.$signatureEncoded"

# Afficher le JWT
$jwt
