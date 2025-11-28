"""API routes for email generation."""

from fastapi import APIRouter

from ..config import get_settings
from ..models import (
    EmailGenerationRequest,
    EmailGenerationResponse,
    EmailAnalysisRequest,
    EmailParametersResponse,
    DetailedEmailAnalysis,
)
from ..services.yandex_gpt_client import YandexGPTService
from ..services.email_analyzer import EmailAnalyzer

router = APIRouter(prefix="/api/emails", tags=["emails"])


def _get_service():
    """Get AI service based on configuration."""
    return YandexGPTService()


def _get_analyzer():
    """Get email analyzer service."""
    service = _get_service()
    return EmailAnalyzer(service)


@router.post("/generate", response_model=EmailGenerationResponse)
def generate_email(request: EmailGenerationRequest) -> EmailGenerationResponse:
    """Generate a professional email based on the request parameters."""
    service = _get_service()
    return service.generate_letter(request)


@router.post("/analyze", response_model=EmailParametersResponse)
def analyze_email(request: EmailAnalysisRequest) -> EmailParametersResponse:
    """Analyze incoming email and automatically determine optimal parameters."""
    service = _get_service()
    
    params = service.analyze_email_parameters(
        subject=request.source_subject,
        body=request.source_body,
        company_context=request.company_context,
    )
    
    return EmailParametersResponse(parameters=params)


@router.post("/analyze-detailed", response_model=DetailedEmailAnalysis)
def analyze_email_detailed(request: EmailAnalysisRequest) -> DetailedEmailAnalysis:
    """Расширенный анализ входящего письма с извлечением ключевой информации."""
    try:
        # Валидация входных данных
        if not request.source_subject or not request.source_subject.strip():
            raise ValueError("Тема письма не может быть пустой")
        if not request.source_body or not request.source_body.strip():
            raise ValueError("Текст письма не может быть пустым")
        
        analyzer = _get_analyzer()
        
        return analyzer.analyze_email_detailed(
            subject=request.source_subject.strip(),
            body=request.source_body.strip(),
            company_context=request.company_context.strip() if request.company_context else "ПАО Банк",
        )
    except ValueError as e:
        # Ошибки валидации - возвращаем понятное сообщение
        import traceback
        error_details = traceback.format_exc()
        print(f"Ошибка валидации в analyze_email_detailed: {e}")
        print(error_details)
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail=str(e))
    except RuntimeError as e:
        # Ошибки Yandex GPT API - возвращаем понятное сообщение
        import traceback
        error_details = traceback.format_exc()
        print(f"Ошибка Yandex GPT в analyze_email_detailed: {e}")
        print(error_details)
        from fastapi import HTTPException
        raise HTTPException(status_code=503, detail=f"Ошибка AI сервиса: {str(e)}")
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Неожиданная ошибка в analyze_email_detailed: {e}")
        print(error_details)
        from fastapi import HTTPException
        raise HTTPException(
            status_code=500, 
            detail=f"Внутренняя ошибка сервера: {str(e)}"
        )
