// Correr e andar devagar
var velocidadeNormal : float = 6;     // andando normal
var velocidadeCorrendo : float = 9;   // segurando o Shift da esquerda (so para a frente)
var velocidadeDevagar : float = 3;    // segurando a tecla C (qualquer direcao)

function Update () {
	var motor : CharacterMotor = GetComponent.<CharacterMotor>();

	var frente : float = velocidadeNormal;
	var lados : float = velocidadeNormal;
	var tras : float = velocidadeNormal;

	if (Input.GetKey(KeyCode.C)) {
		// devagar em todas as direcoes
		frente = velocidadeDevagar;
		lados = velocidadeDevagar;
		tras = velocidadeDevagar;
	} else if (Input.GetKey(KeyCode.LeftShift)) {
		// corre so para a frente
		frente = velocidadeCorrendo;
	}

	motor.movement.maxForwardSpeed = frente;
	motor.movement.maxSidewaysSpeed = lados;
	motor.movement.maxBackwardsSpeed = tras;
}

@script RequireComponent(CharacterMotor)