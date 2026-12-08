# 📚 AI 도서 표지 생성 및 도서 관리 시스템

## 1. 프로젝트 소개

본 프로젝트는 **KT AIVLE School 2반 7조의 5차 미니프로젝트**로, 4차의 도서 관리 화면과 AI 표지 생성 흐름을 이어받고 도서 API를 Spring Boot와 H2로 이전했습니다.

사용자는 도서를 등록·조회·수정·삭제할 수 있으며, OpenAI API를 활용하여 책의 내용과 분위기에 어울리는 표지 이미지를 생성할 수 있습니다.

생성된 배경 이미지에는 도서 제목, 저자, 출판사 및 한 줄 소개를 Canvas API로 합성하여 최종 표지로 저장합니다.

## 2. 주요 기능

### 2-1. 도서 관리
- 도서 등록·조회·수정·삭제 (CRUD)
- 제목 및 저자 검색
- 장르별 필터링
- 즐겨찾기 등록 및 즐겨찾기 도서만 보기
- 도서 카드 마우스 오버 시 내용 미리보기
- 필수 입력값 및 글자 수 유효성 검사

### 2-2. AI 표지 생성
- 도서 정보를 기반으로 표지 생성 프롬프트 추천
- 프롬프트 직접 입력 및 수정
- 표지 한 줄 소개 입력 및 AI 추천
- OpenAI API를 이용한 배경 이미지 생성
- 생성 결과 미리보기
- 동일 입력 조건의 캐시 이미지 재사용
- Canvas API로 제목·저자·출판사·소개 문구 합성
- 최종 표지 저장 및 도서 화면 반영

※ 새로운 AI 이미지 생성 시 API 이용 요금이 발생할 수 있습니다.

## 3. 주요 화면

### 3-1. 도서 목록

도서 목록을 확인하고 제목·저자 검색, 장르 필터링, 즐겨찾기 기능을 이용할 수 있습니다.

![도서 목록 화면](docs/images/01-book-list.png)

### 3-2. 도서 상세

도서의 표지 및 상세 정보를 확인하고 수정, 삭제, AI 표지 생성 기능으로 이동할 수 있습니다.

![도서 상세 화면](docs/images/02-book-detail.png)

### 3-3. AI 표지 생성

OpenAI API Key와 이미지 크기를 설정하고,
추천된 프롬프트 및 한 줄 소개를 직접 수정하여
원하는 분위기의 AI 표지를 생성할 수 있습니다.

![AI 표지 생성 화면](docs/images/03-ai-generator.png)

### 3-4. AI 이미지 생성 결과 미리보기

생성된 배경 이미지를 미리 확인하고 원하는 결과를 선택하여 저장할 수 있습니다.

![AI 표지 미리보기](docs/images/04-ai-cover-preview.png)

### 3-5. 최종 표지 저장 결과

생성된 배경 이미지에 도서 제목, 저자, 출판사, 한 줄 소개를 합성하여 최종 표지를 저장합니다.

![최종 표지 저장 결과](docs/images/05-cover-result.png)

## 4. 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| Frontend | React 19, Vite |
| UI | Material UI (MUI), CSS |
| 도서 API | Spring Boot, Spring MVC, Bean Validation |
| 데이터 저장 | Spring Data JPA, H2 인메모리 DB |
| AI API 서버 | Node.js, Express |
| AI | OpenAI API |
| 이미지 처리 | HTML Canvas API |
| API 통신 | Fetch API |
| 협업 및 버전 관리 | Git, GitHub |

## 5. 프로젝트 실행 방법

### 5-1. 준비

Node.js 22.12 이상, npm, Git, JDK 17이 필요합니다. 백엔드는 저장소에 포함된 Gradle Wrapper로 실행합니다.

```powershell
git clone https://github.com/obgybbl77/-4-.git
cd .\-4-
npm.cmd ci
Copy-Item .env.example .env
```

이미 저장소가 있다면 프로젝트 루트에서 의존성을 설치하고 기존 `.env` 설정을 사용합니다.

| 환경 변수 | 기본 주소 또는 설정 |
| --- | --- |
| `VITE_BOOKS_URL` | `http://localhost:8080/books` |
| `VITE_AI_URL` | `http://localhost:3001/api` |
| `OPENAI_API_KEY` | AI 서버에서 사용할 키. 화면에서 직접 입력한다면 비워둡니다. |

화면에서 입력한 키를 우선 사용하고, 입력값이 없으면 AI 서버의 환경 변수를 사용합니다. 키 값은 `.env` 또는 화면에서만 설정합니다. `.env`는 Git에서 제외됩니다.

### 5-2. 개발 서버 실행

Windows에서 프로젝트 루트의 통합 실행 명령을 사용합니다.

```powershell
npm.cmd run dev:all
```

서비스별 로그를 확인하려면 서로 다른 터미널에서 개별 실행할 수 있습니다.

| 서비스 | 프로젝트 루트에서 실행 | 접속 주소 |
| --- | --- | --- |
| React | `npm.cmd run dev` | [http://localhost:5173](http://localhost:5173) |
| Spring Boot | `npm.cmd run dev:backend` | [http://localhost:8080/books](http://localhost:8080/books) |
| Express AI 서버 | `npm.cmd run dev:ai` | `http://localhost:3001/api` |

macOS·Linux에서는 루트에서 `npm run dev`와 `npm run dev:ai`를 각각 실행하고, 백엔드 터미널에서 `cd backend` 후 `bash ./gradlew bootRun`을 실행합니다.

브라우저에서 React 주소를 열어 서비스를 사용합니다. 도서 API 주소에서 도서 목록 JSON이나 `[]`가 보이면 Spring Boot가 응답하는 상태입니다. H2 콘솔은 [http://localhost:8080/h2-console](http://localhost:8080/h2-console)이며 JDBC URL은 `jdbc:h2:mem:bookdb`입니다. 로그인 설정은 [application.yaml](backend/src/main/resources/application.yaml)에서 확인할 수 있습니다. H2는 메모리 DB이므로 백엔드 재시작 시 테스트 데이터가 초기화됩니다.


## 6. AI 표지 생성 사용 방법

1. 도서 목록에서 표지를 생성할 도서를 선택합니다.
2. 도서 상세 화면에서 **AI 표지 생성** 버튼을 클릭합니다.
3. OpenAI API Key를 입력합니다. (서버에 키가 설정되어 있다면 생략 가능)
4. 이미지 크기를 선택합니다.
   - 1024 × 1536: 세로형 (기본값)
   - 1024 × 1024: 정사각형
   - 1536 × 1024: 가로형
5. 추천된 프롬프트와 한 줄 소개를 확인하고 수정합니다.
6. **새 AI 이미지 생성** 버튼을 클릭합니다.
7. 생성된 배경 이미지를 미리 확인합니다.
8. **이 표지 저장** 버튼을 클릭하면 제목·저자 등이 이미지에 합성됩니다.
9. 도서 목록 및 상세 화면에서 저장된 표지를 확인합니다.

이미지 생성에는 GPT Image 2 모델을 사용하며,
새 이미지 생성 시 API 이용 요금이 발생할 수 있습니다.

## 7. 프로젝트 구조

```text
프로젝트/
├── backend/                  # Spring Boot 도서 API와 H2 설정
├── docs/
│   └── images/                 # README 주요 화면
├── public/                     # 정적 리소스
├── server/
│   └── index.mjs               # AI API 서버
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── BookDetail.jsx
│   │   ├── BookForm.jsx
│   │   ├── BookList.jsx
│   │   ├── CoverGenerator.jsx
│   │   └── Header.jsx
│   ├── utils/
│   │   ├── composeBookCover.js
│   │   └── coverStyle.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json                     # 4차 json-server 데이터 참고용
├── .env.example                # 개발 환경 변수 예시
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

`.env` 파일은 각 개발자가 로컬 환경에 별도로 생성합니다.

## 8. 팀 구성 및 역할

| 이름 | 담당 업무 | 팀 내 역할 |
| --- | --- | --- |
| 정수아 | AI·프론트엔드 연동 | 조장 |
| 손요한 | PM | 발표자 |
| 김태규 | 통합·예외 처리 | PPT 제작자 |
| 이진석 | 백엔드 개발 (Controller·요청 검증) | PPT 제작자 |
| 손희지 | 백엔드 개발 | 검토 담당자 |
| 김다연 | 백엔드 개발 (Entity·Repository·Service) | 서기 |

## 9. Git 협업 방식

- `main`: 팀 공용 브랜치
- `feat/기능명`: 기능 개발 브랜치
- `docs/기능명`: 문서 작업 브랜치
- 각자 작업 브랜치에서 수정 후 Push합니다.
- Pull Request를 통해 변경사항을 검토하고 병합합니다.

※ API Key 및 기타 민감한 정보는 GitHub에 커밋하지 않습니다.

## 10. 도서 API와 입력 검증

| 기능 | 메서드와 경로 | 성공 응답 |
| --- | --- | --- |
| 전체 조회 | `GET /books` | `200 OK`, 도서 배열 |
| 상세 조회 | `GET /books/{id}` | `200 OK`, 도서 객체 |
| 등록 | `POST /books` | `201 Created`, 등록된 도서 객체 |
| 부분 수정 | `PATCH /books/{id}` | `200 OK`, 수정된 도서 객체 |
| 삭제 | `DELETE /books/{id}` | `204 No Content`, 빈 응답 본문 |

- 현재 응답의 `id`는 숫자입니다. 등록 시 제목·저자·출판사·장르를 입력해야 하며 본문은 선택입니다. `createdAt`과 `updatedAt`은 백엔드에서 관리합니다.
- 즐겨찾기와 표지 저장은 `PATCH /books/{id}`를 사용합니다. React는 Canvas로 합성한 이미지를 `coverImageUrl`에 담고, `coverPrompt`, `coverTagline`과 함께 저장합니다.
- 잘못된 등록·수정 입력은 `400`, 존재하지 않는 도서를 조회·수정·삭제하는 요청은 `404`로 처리합니다. 전역 예외 처리 응답의 `message`에 오류 사유가 들어갑니다.
- Express의 `POST /api/recommend-prompt`는 표지 문구를 추천하고, `POST /api/generate-cover`는 배경 이미지를 생성합니다. Spring Boot는 합성된 표지와 관련 필드를 도서 데이터에 저장합니다.

## 11. 트러블슈팅

| 증상 | 확인 및 해결 |
| --- | --- |
| React에서 도서 API 요청이 실패함 | Spring Boot가 `8080`에서 실행 중인지 확인하고 React는 CORS에서 허용한 `http://localhost:5173`으로 접속합니다. |
| 삭제 후 빈 응답을 읽는 과정에서 화면 오류가 발생함 | React 공통 요청 함수에서 `204` 응답의 JSON 파싱을 건너뜁니다. |
| 없는 도서 요청이나 잘못된 수정값에서 `500`이 반환됨 | 전역 예외 처리에서 도서 없음은 `404`, 등록·수정 입력 검증 실패는 `400`으로 매핑했습니다. |
| 서버를 재시작한 뒤 이전 도서 ID가 `404`를 반환함 | H2 데이터가 초기화됐으므로 테스트 도서를 다시 등록하고 응답의 새 ID로 확인합니다. |
| 통합 실행 중 포트 충돌이 발생함 | 기존 실행을 종료하고 통합 실행이나 개별 실행 중 하나를 사용합니다. |

## 12. 제출 전 확인

- [ ] 도서 등록·수정·삭제 후 React 화면과 재조회 결과가 일치하는지 확인
- [ ] 없는 도서의 `404`와 잘못된 수정값의 `400`을 최신 빌드에서 재검증
- [ ] AI 표지 저장 후 새로고침하고 같은 도서에서 이미지와 문구가 유지되는지 확인


