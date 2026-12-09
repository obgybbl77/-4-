# 📚 책 옷장

AI 표지 생성과 도서 관리

## 1. 프로젝트 소개

본 프로젝트는 **KT AIVLE School 2반 7조의 5차 미니프로젝트**로, 4차의 도서 관리 화면과 AI 표지 생성 흐름을 이어받고 도서 API를 Spring Boot와 H2로 이전했습니다.

사용자는 도서를 등록·조회·수정·삭제할 수 있으며, OpenAI API를 활용하여 책의 내용과 분위기에 어울리는 표지 이미지를 생성할 수 있습니다.

생성된 배경 이미지에는 도서 제목, 저자, 출판사 및 한 줄 소개를 Canvas API로 합성하여 최종 표지로 저장합니다.

## 2. 주요 기능

### 2-1. 도서 관리
- 도서 등록·조회·수정·삭제 (CRUD)
- 삭제한 도서를 휴지통에서 확인하고 복원하거나 영구 삭제
- 제목 및 저자 검색
- 장르별 필터링
- 즐겨찾기 등록 및 즐겨찾기 도서만 보기
- 도서 카드에 마우스를 올려 내용 미리보기
- 목록 보기와 3D 책장 보기 전환. 책장에서는 장르별로 책을 둘러보고 펼쳐 볼 수 있습니다.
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
- 원본 배경이 저장된 도서의 제목·저자·출판사·한 줄 소개를 수정하면 표지 자동 갱신

※ 새로운 AI 이미지 생성 시 API 이용 요금이 발생할 수 있습니다.

## 3. 주요 화면

도서 목록과 상세, 3D 책장 화면은 팀에서 예시 도서 세 권으로 직접 확인한 결과입니다.

### 3-1. 도서 목록

상단 책장 배너 아래에서 **도서 등록**과 **휴지통**을 열 수 있습니다. **목록 보기**에서는 제목·저자 검색, 장르 필터, 즐겨찾기 필터를 이용할 수 있습니다.

![도서 목록 화면](docs/images/01-book-list.png)

### 3-2. 3D 책장 보기

**책장 보기**로 전환하면 도서가 장르별로 배치됩니다. 책에 마우스를 올리면 표지를 미리 볼 수 있고, 클릭하면 책이 펼쳐집니다. 펼친 책에서 **상세 보기**를 선택하면 도서 상세 화면으로 이동합니다. 즐겨찾기한 책은 책등의 리본으로 표시됩니다.

![장르별 3D 책장에서 책 표지 미리보기](docs/images/06-bookshelf.png)

<details>
<summary>책을 펼친 화면</summary>

![책을 펼친 화면과 상세 보기 버튼](docs/images/07-open-book.png)

</details>

### 3-3. 도서 상세

도서의 표지와 상세 정보를 보고 수정하거나 AI 표지를 만들 수 있습니다. **삭제**를 누르면 도서가 휴지통으로 이동합니다.

![도서 상세 화면](docs/images/02-book-detail.png)

### 3-4. AI 표지 생성

OpenAI API Key와 이미지 크기를 설정하고,
추천된 프롬프트 및 한 줄 소개를 직접 수정하여
원하는 분위기의 AI 표지를 생성할 수 있습니다.

![AI 표지 생성 화면](docs/images/03-ai-generator.png)

### 3-5. AI 이미지 생성 결과 미리보기

생성된 배경 이미지를 미리 확인하고 원하는 결과를 선택하여 저장할 수 있습니다.

![AI 표지 미리보기](docs/images/04-ai-cover-preview.png)

### 3-6. 최종 표지 저장 결과

생성된 배경 이미지에 도서 제목, 저자, 출판사, 한 줄 소개를 합성하여 최종 표지를 저장합니다.

![최종 표지 저장 결과](docs/images/05-cover-result.png)

### 3-7. 휴지통

상단 헤더의 **휴지통** 버튼을 눌러 삭제한 도서를 확인합니다. **복원**을 누르면 도서 정보와 표지가 목록으로 돌아오고, 도서에는 새 ID가 발급됩니다. **영구삭제**를 누르면 해당 항목이 휴지통에서 제거됩니다.

## 4. 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| Frontend | React 19, Vite |
| UI | Material UI (MUI), CSS |
| 도서 API | Spring Boot, Spring MVC, Bean Validation |
| 데이터 저장 | Spring Data JPA, H2 파일 DB |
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

브라우저에서 React 주소를 열어 서비스를 사용합니다. 도서 API 주소에서 도서 목록 JSON이나 `[]`가 보이면 Spring Boot가 응답하는 상태입니다.

H2 콘솔은 [http://localhost:8080/h2-console](http://localhost:8080/h2-console)에서 열 수 있습니다. JDBC URL은 `jdbc:h2:file:./data/bookdb`이며 로그인 설정은 [application.yaml](backend/src/main/resources/application.yaml)에서 확인할 수 있습니다. 위 실행 방법처럼 `backend` 폴더를 기준으로 실행하면 DB 파일은 `backend/data/`에 저장됩니다. 같은 작업 디렉터리에서 백엔드를 재시작하면 파일 모드에서 저장한 도서, AI 표지, 휴지통 데이터를 계속 사용할 수 있습니다. DB 파일은 로컬에 보관합니다.

Spring Boot가 허용하는 React 주소는 `application.yaml`의 `app.cors.allowed-origins`에서 변경할 수 있습니다. 기본값은 `http://localhost:5173`입니다.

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
8. **이 표지 저장** 버튼을 클릭하면 제목·저자·출판사·한 줄 소개가 합성됩니다. 원본 배경도 함께 저장됩니다.
9. 도서 목록 및 상세 화면에서 저장된 표지를 확인합니다.

이미지 생성에는 GPT Image 2 모델을 사용하며,
새 이미지 생성 시 API 이용 요금이 발생할 수 있습니다.

### 6-1. 기존 표지의 문구 수정

원본 배경이 저장된 도서에서 제목·저자·출판사·한 줄 소개 중 하나를 수정하면, React가 Canvas로 표지를 다시 합성해 도서 정보와 함께 저장합니다. 이때 AI 생성 요청은 발생하지 않습니다. 최종 표지만 저장된 도서는 도서 정보가 수정되고 표지를 갱신할 원본이 없다는 안내가 표시됩니다.

## 7. 프로젝트 구조

```text
프로젝트/
├── backend/                    # Spring Boot 도서·휴지통 API와 H2 설정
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
│   │   ├── BookShelf.jsx
│   │   ├── BookShelf.css
│   │   ├── CoverGenerator.jsx
│   │   ├── Header.jsx
│   │   └── TrashList.jsx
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

## 10. 도서·휴지통 API

### 10-1. 도서 API

| 기능 | 메서드와 경로 | 성공 응답 |
| --- | --- | --- |
| 전체 조회 | `GET /books` | `200 OK`, 도서 배열 |
| 상세 조회 | `GET /books/{id}` | `200 OK`, 도서 객체 |
| 등록 | `POST /books` | `201 Created`, 등록된 도서 객체 |
| 부분 수정 | `PATCH /books/{id}` | `200 OK`, 수정된 도서 객체 |
| 직접 삭제 | `DELETE /books/{id}` | `204 No Content`, 빈 응답 본문 |

- 현재 응답의 `id`는 숫자입니다. 등록 시 제목·저자·출판사·장르를 입력해야 하며 본문은 선택입니다. `createdAt`과 `updatedAt`은 백엔드에서 관리합니다.
- 즐겨찾기와 표지 저장은 `PATCH /books/{id}`를 사용합니다. AI 표지를 저장할 때는 합성 이미지(`coverImageUrl`), 원본 배경(`coverBackgroundUrl`), 프롬프트(`coverPrompt`), 한 줄 소개(`coverTagline`)를 함께 보냅니다.
- Express의 `POST /api/recommend-prompt`는 표지 문구를 추천하고, `POST /api/generate-cover`는 배경 이미지를 생성합니다. Spring Boot는 합성된 표지와 관련 필드를 도서 데이터에 저장합니다.

### 10-2. 휴지통 API

| 기능 | 메서드와 경로 | 성공 응답 |
| --- | --- | --- |
| 휴지통 목록 | `GET /trash` | `200 OK`, 삭제 시각이 최신인 항목부터 반환 |
| 휴지통 이동 | `POST /trash/books/{bookId}` | `201 Created`, 휴지통 항목 |
| 도서 복원 | `POST /trash/{id}/restore` | `201 Created`, 새 ID가 발급된 도서 객체 |
| 영구 삭제 | `DELETE /trash/{id}` | `204 No Content`, 빈 응답 본문 |

React의 **삭제** 버튼은 휴지통 이동 API를 호출합니다. 이동할 때는 도서 ID인 `bookId`를 쓰고, 복원과 영구 삭제에는 휴지통 항목의 `id`를 사용합니다.

### 10-3. 트랜잭션과 예외 처리

[BookService](backend/src/main/java/com/aivle/bookapp/service/BookService.java)는 도서 등록·수정·삭제에 `@Transactional`을, 목록·상세 조회에 `@Transactional(readOnly = true)`를 적용합니다. [TrashService](backend/src/main/java/com/aivle/bookapp/service/TrashService.java)는 도서를 휴지통으로 이동하거나 복원할 때 두 테이블의 변경을 하나의 트랜잭션으로 처리합니다.

존재하지 않는 도서를 상세 조회하면 `BookNotFoundException`이 발생합니다. [GlobalExceptionHandler](backend/src/main/java/com/aivle/bookapp/exception/GlobalExceptionHandler.java)는 `@RestControllerAdvice`로 예외를 모아 처리하고, 응답에 `status`, `message`, `timestamp`를 담습니다. 잘못된 입력·JSON·ID 형식은 `400`, 없는 도서·휴지통 항목·경로는 `404`, 지원하지 않는 요청 메서드는 `405`, 지원하지 않는 요청 본문 형식은 `415`를 반환합니다.

## 11. 트러블슈팅

| 증상 | 확인 및 해결 |
| --- | --- |
| React에서 도서 API 요청이 실패함 | Spring Boot가 `8080`에서 실행 중인지 확인하고 React 주소를 `app.cors.allowed-origins` 설정과 맞춥니다. |
| 영구 삭제 후 빈 응답을 읽는 과정에서 화면 오류가 발생함 | React 공통 요청 함수에서 `204` 응답의 JSON 파싱을 건너뜁니다. |
| 없는 도서 요청이나 잘못된 수정값에서 `500`이 반환됨 | 전역 예외 처리에서 도서 없음은 `404`, 등록·수정 입력 검증 실패는 `400`으로 매핑했습니다. |
| 재시작 후 기존 도서가 보이지 않음 | JDBC URL과 백엔드 실행 디렉터리가 이전과 같은지 확인합니다. 상대 경로 `./data/bookdb`는 실행 디렉터리를 기준으로 해석됩니다. |
| `Database may be already in use`가 표시됨 | 같은 H2 파일을 사용 중인 백엔드 프로세스를 종료한 뒤 Spring Boot를 하나만 실행합니다. |
| 통합 실행 중 포트 충돌이 발생함 | 기존 실행을 종료하고 통합 실행이나 개별 실행 중 하나를 사용합니다. |
| 없는 도서의 상세 조회가 실패함 | React가 서버 오류 메시지를 표시한 뒤 목록으로 돌아가 서버의 최신 목록을 조회합니다. |
| 표지 주소를 저장할 때 `400`이 반환됨 | 값이 비어 있지 않으면 `data:image/`, `http://`, `https://` 중 하나로 시작해야 합니다. `coverImageUrl`은 등록·수정, `coverBackgroundUrl`은 수정 시 검사합니다. |

## 12. 주요 구현 결과

- React 도서 관리 화면을 Spring Boot 도서·휴지통 API와 연동했습니다.
- AI 표지의 원본 배경을 함께 저장하고, 도서 정보를 수정하면 Canvas로 표지 문구를 갱신합니다.
- 삭제한 도서를 휴지통으로 이동하고 복원하거나 영구삭제할 수 있습니다.
- 장르별 3D 책장에서 책을 펼쳐 보고 상세 화면으로 이동할 수 있습니다.
- H2 파일 모드로 도서와 표지, 휴지통 데이터를 재시작 후에도 유지합니다.



