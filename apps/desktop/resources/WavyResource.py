from fastapi import APIRouter
from agents.LocalAgent import WayvAgent

router = APIRouter()

@router.post("/local-agent/wayv")
async def iniciar_wayv():

    agente = WayvAgent()

    resultado = await agente.ejecutar()

    return {
        "success": True,
        "resultado": resultado
    }