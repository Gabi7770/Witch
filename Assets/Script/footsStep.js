// Sons dos passos do jogador
var ground : AudioClip[];                   // lista com os sons de passo
var audioStepLengthWalk : float = 0.45;     // tempo entre passos andando normal
var audioStepLengthRun : float = 0.30;      // tempo entre passos correndo
var audioStepLengthSlow : float = 0.90;     // tempo entre passos andando devagar
var volumeNormal : float = 0.1;             // volume andando e correndo
var volumeDevagar : float = 0.05;           // volume andando devagar

private var step : boolean = true;          // indica se ja pode tocar o proximo passo

function OnControllerColliderHit (hit : ControllerColliderHit) {
	var controller : CharacterController = GetComponent(CharacterController);
	var motor : CharacterMotor = GetComponent.<CharacterMotor>();
	var movimento : Vector3 = controller.velocity;
	movimento.y = 0;                          // ignora subida e descida
	var velocidade : float = movimento.magnitude;
	var chao : boolean = hit.gameObject.tag == "Ground" || hit.gameObject.tag == "Untagged";

	// so toca se estiver no chao e andando
	if (controller.isGrounded && chao && velocidade > 1 && step) {
		if (motor.movement.maxForwardSpeed < 5) {
			WalkOnGround(audioStepLengthSlow, volumeDevagar);   // devagar
		} else if (motor.movement.maxForwardSpeed > 7 && velocidade > 6.5) {
			WalkOnGround(audioStepLengthRun, volumeNormal);     // correndo
		} else {
			WalkOnGround(audioStepLengthWalk, volumeNormal);    // normal
		}
	}
}

function WalkOnGround (espera : float, volume : float) {
	step = false;
	GetComponent.<AudioSource>().clip = ground[Random.Range(0, ground.length)];  // sorteia um som
	GetComponent.<AudioSource>().volume = volume;
	GetComponent.<AudioSource>().Play();
	yield WaitForSeconds(espera);  // espera antes do proximo passo
	step = true;
}

@script RequireComponent(AudioSource)