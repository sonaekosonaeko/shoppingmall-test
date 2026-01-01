# 🚀 무료 배포 가이드

shoppingmall-test 프로젝트를 무료로 배포하는 방법입니다.

## 📋 배포 옵션 비교

| 플랫폼 | 무료 플랜 | 추천도 | 특징 |
|--------|----------|--------|------|
| **Vercel** | ✅ | ⭐⭐⭐⭐⭐ | Next.js 제작사, 자동 배포, 가장 쉬움 |
| Netlify | ✅ | ⭐⭐⭐⭐ | 좋은 무료 플랜, CI/CD 포함 |
| Railway | ✅ | ⭐⭐⭐ | 간단한 설정, 월 $5 크레딧 |
| Render | ✅ | ⭐⭐⭐ | 무료 플랜 있음, 느릴 수 있음 |

---

## 🎯 방법 1: Vercel 배포 (가장 추천)

Vercel은 Next.js를 만든 회사이며, Next.js 프로젝트에 최적화되어 있습니다.

### 장점
- ✅ 완전 무료 (개인 프로젝트)
- ✅ 자동 HTTPS
- ✅ 자동 배포 (Git 푸시 시)
- ✅ 글로벌 CDN
- ✅ 커스텀 도메인 지원
- ✅ 환경 변수 관리
- ✅ 이미 Vercel Analytics 포함

### 단계별 가이드

#### 1단계: GitHub에 프로젝트 업로드

```bash
# 프로젝트 디렉토리로 이동
cd project/shoppingmall-test

# Git 초기화 (아직 안 했다면)
git init

# .gitignore 확인 (이미 있음)
# node_modules는 제외됨

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: ATELIER MODE shoppingmall"

# GitHub에서 새 저장소 생성 후
# (GitHub.com → New Repository → 이름: shoppingmall-test)

# 원격 저장소 연결
git remote add origin https://github.com/사용자명/shoppingmall-test.git

# 푸시
git branch -M main
git push -u origin main
```

#### 2단계: Vercel에 배포

1. **Vercel 가입**
   - https://vercel.com 접속
   - "Sign Up" 클릭
   - GitHub 계정으로 로그인 (권장)

2. **프로젝트 가져오기**
   - 대시보드에서 "Add New..." → "Project" 클릭
   - "Import Git Repository" 선택
   - GitHub 저장소 선택
   - "Import" 클릭

3. **프로젝트 설정**
   - **Framework Preset**: Next.js (자동 감지됨)
   - **Root Directory**: `./` (기본값)
   - **Build Command**: `npm run build` (자동)
   - **Output Directory**: `.next` (자동)
   - **Install Command**: `npm install` (자동)

4. **환경 변수 설정** (필요한 경우)
   - 환경 변수가 있다면 여기서 추가
   - 현재 프로젝트는 환경 변수 불필요

5. **배포 시작**
   - "Deploy" 버튼 클릭
   - 약 1-2분 대기
   - 배포 완료!

#### 3단계: 배포 확인

- 배포 완료 후 자동으로 생성된 URL 확인
- 예: `https://shoppingmall-test-xxx.vercel.app`
- 이 URL로 접속하여 사이트 확인

#### 4단계: 커스텀 도메인 설정 (선택사항)

1. Vercel 대시보드 → 프로젝트 → Settings → Domains
2. 원하는 도메인 입력
3. DNS 설정 안내에 따라 도메인 설정

---

## 🌐 방법 2: Netlify 배포

### 단계별 가이드

1. **Netlify 가입**
   - https://www.netlify.com 접속
   - GitHub 계정으로 로그인

2. **프로젝트 배포**
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - "Deploy site" 클릭

3. **Next.js 플러그인 설치**
   - Netlify 대시보드 → Plugins
   - "Next.js Runtime" 플러그인 설치

---

## 🚂 방법 3: Railway 배포

### 단계별 가이드

1. **Railway 가입**
   - https://railway.app 접속
   - GitHub 계정으로 로그인

2. **프로젝트 생성**
   - "New Project" → "Deploy from GitHub repo"
   - 저장소 선택

3. **설정**
   - 자동으로 Next.js 감지
   - 빌드 및 배포 자동 시작

---

## 📝 배포 전 체크리스트

### 필수 확인 사항

- [ ] `package.json`에 빌드 스크립트 확인 (`"build": "next build"`)
- [ ] `.gitignore`에 `node_modules`, `.next` 포함 확인
- [ ] 환경 변수가 있다면 배포 플랫폼에 추가
- [ ] 로컬에서 `npm run build` 성공 확인

### 빌드 테스트

```bash
# 프로젝트 디렉토리에서
cd project/shoppingmall-test

# 의존성 설치
npm install

# 빌드 테스트
npm run build

# 빌드 성공 확인
# .next 폴더가 생성되면 성공
```

---

## 🔧 문제 해결

### 빌드 에러 발생 시

1. **TypeScript 에러**
   ```bash
   npm run lint
   # 에러 수정 후 다시 빌드
   ```

2. **의존성 문제**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **환경 변수 누락**
   - 배포 플랫폼의 환경 변수 설정 확인

### 배포 후 페이지가 안 보일 때

1. 빌드 로그 확인
2. 콘솔 에러 확인
3. 환경 변수 확인
4. Next.js 설정 확인 (`next.config.ts`)

---

## 💡 추천 배포 플랫폼: Vercel

**이유:**
- ✅ Next.js 제작사가 만든 플랫폼
- ✅ 가장 빠르고 안정적
- ✅ 자동 최적화
- ✅ 이미 프로젝트에 Vercel Analytics 포함
- ✅ 무료 플랜이 충분함

**무료 플랜 제한:**
- 월 100GB 대역폭
- 무제한 프로젝트
- 자동 HTTPS
- 커스텀 도메인 지원

---

## 📚 추가 리소스

- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/app/building-your-application/deploying)
- [Netlify Next.js 가이드](https://docs.netlify.com/integrations/frameworks/nextjs/)

---

## 🎉 배포 완료 후

배포가 완료되면:
1. 배포된 URL 공유
2. 커스텀 도메인 연결 (선택)
3. Google Analytics 등 분석 도구 추가 (선택)
4. SEO 최적화 (선택)

**축하합니다! 🎊 사이트가 전 세계에 공개되었습니다!**

