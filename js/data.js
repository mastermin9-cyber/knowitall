// 브론즈/실버/골드 구간 카운터 데이터
// 낮은 티어에서는 단순하고 강력한 챔피언이 유리하며, 조작 난이도가 높은 챔프는 승률이 낮음

const CHAMPION_DATA = {

  // ==================== 탑 ====================

  "가렌": {
    name: "가렌",
    engName: "Garen",
    role: "탑",
    counters: [
      { name: "다리우스", engName: "Darius", winRate: 52.1, tip: "출혈 스택 5개 쌓이면 무조건 후퇴. 짧은 교전 후 빠지기" },
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 53.8, tip: "AP 딜이라 가렌 W 방어력 효율 낮음. 궁에 갇히면 도망 불가" },
      { name: "요릭", engName: "Yorick", winRate: 54.2, tip: "무덤 벽에 갇히면 가렌 Q가 무의미. 소환수 딜 무시 못함" }
    ]
  },
  "다리우스": {
    name: "다리우스",
    engName: "Darius",
    role: "탑",
    counters: [
      { name: "요릭", engName: "Yorick", winRate: 54.7, tip: "무덤 벽으로 고립시키고 소환수 딜. 브실골에서 요릭 승률 최상위" },
      { name: "일라오이", engName: "Illaoi", winRate: 53.5, tip: "촉수 근처에서 싸우면 다리우스도 녹음. E 맞으면 절대 싸우지 말 것" },
      { name: "닥터 문도", engName: "DrMundo", winRate: 52.8, tip: "문도 패시브로 다리우스 E 끌기 무시. 후반 탱킹으로 압도" }
    ]
  },
  "일라오이": {
    name: "일라오이",
    engName: "Illaoi",
    role: "탑",
    counters: [
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 54.6, tip: "궁으로 일라오이를 죽음의 영역에 가두면 촉수 없이 싸워야 함" },
      { name: "요릭", engName: "Yorick", winRate: 53.2, tip: "무덤 벽으로 일라오이 궁 범위 제한. 소환수가 촉수보다 지속 딜 유리" },
      { name: "티모", engName: "Teemo", winRate: 52.9, tip: "원거리 견제로 일라오이 접근 차단. E 맞아도 거리 유지하면 안전" }
    ]
  },
  "티모": {
    name: "티모",
    engName: "Teemo",
    role: "탑",
    counters: [
      { name: "요릭", engName: "Yorick", winRate: 55.3, tip: "무덤 소환수가 티모 버섯 무시하고 압박. 벽으로 도주 차단" },
      { name: "말파이트", engName: "Malphite", winRate: 54.1, tip: "패시브 방패로 포킹 버티기. 6렙 궁 한 방이면 티모 증발" },
      { name: "판테온", engName: "Pantheon", winRate: 53.7, tip: "W 점프 후 풀콤보에 티모 녹음. 브실골에서 판테온 올인 대응 못함" }
    ]
  },
  "나서스": {
    name: "나서스",
    engName: "Nasus",
    role: "탑",
    counters: [
      { name: "다리우스", engName: "Darius", winRate: 56.2, tip: "초반 압박으로 스택 쌓기 완전 방해. 브실골 나서스는 초반 멸망" },
      { name: "일라오이", engName: "Illaoi", winRate: 54.8, tip: "촉수로 라인 장악. 나서스 Q 파밍 자체를 허용 안 함" },
      { name: "레넥톤", engName: "Renekton", winRate: 53.5, tip: "짧은 교전 반복으로 나서스 체력 소모. 스택 쌓을 틈을 안 줌" }
    ]
  },
  "리븐": {
    name: "리븐",
    engName: "Riven",
    role: "탑",
    counters: [
      { name: "레넥톤", engName: "Renekton", winRate: 55.8, tip: "브실골 리븐은 콤보 미숙. 레넥톤 단순 올인에 녹음" },
      { name: "뽀삐", engName: "Poppy", winRate: 54.9, tip: "W로 리븐 Q3, E 전부 차단. 벽몰이 한 방" },
      { name: "가렌", engName: "Garen", winRate: 53.4, tip: "브실골에서 가렌 W 타이밍만 맞추면 리븐 콤보 흡수 가능" }
    ]
  },
  "피오라": {
    name: "피오라",
    engName: "Fiora",
    role: "탑",
    counters: [
      { name: "말파이트", engName: "Malphite", winRate: 55.1, tip: "브실골 피오라는 급소 찾기 미숙. 말파 방어력에 딜이 안 들어감" },
      { name: "뽀삐", engName: "Poppy", winRate: 53.6, tip: "W로 피오라 Q 돌진 차단. 벽몰이로 역킬 가능" },
      { name: "세트", engName: "Sett", winRate: 52.8, tip: "W 진정한 근성 한 방으로 피오라 녹임. 단순한 조작이 유리" }
    ]
  },
  "잭스": {
    name: "잭스",
    engName: "Jax",
    role: "탑",
    counters: [
      { name: "말파이트", engName: "Malphite", winRate: 55.3, tip: "잭스 기본 공격 의존도 높은데 말파 방어력에 무력화" },
      { name: "일라오이", engName: "Illaoi", winRate: 53.9, tip: "촉수 범위에서 싸우면 잭스 E 회피도 의미 없음" },
      { name: "뽀삐", engName: "Poppy", winRate: 53.2, tip: "W로 잭스 Q 도약 차단. 벽몰이 콤보" }
    ]
  },
  "요릭": {
    name: "요릭",
    engName: "Yorick",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 53.7, tip: "일라오이 궁이 요릭 소환수도 때림. 촉수 범위 피할 것" },
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 54.3, tip: "궁으로 요릭만 끌고 가면 소환수 전부 사라짐" },
      { name: "트린다미어", engName: "Tryndamere", winRate: 52.5, tip: "궁으로 요릭 올인 버티고 스플릿 경쟁에서 유리" }
    ]
  },
  "말파이트": {
    name: "말파이트",
    engName: "Malphite",
    role: "탑",
    counters: [
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 55.7, tip: "AP 지속 딜이라 말파 방어력 무의미. 궁에 갇히면 탈출 불가" },
      { name: "사일러스", engName: "Sylas", winRate: 54.5, tip: "AP 딜로 말파 녹이고 궁 탈취하면 그대로 돌려줌" },
      { name: "닥터 문도", engName: "DrMundo", winRate: 53.1, tip: "문도 회복량을 말파가 감당 못함. 후반 탱킹 차이 압도적" }
    ]
  },
  "세트": {
    name: "세트",
    engName: "Sett",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.2, tip: "촉수 근처에서 싸우면 세트도 녹음. E 맞으면 후퇴 필수" },
      { name: "싱기드", engName: "Singed", winRate: 53.5, tip: "독 깔고 도망치면 세트가 쫓아갈 수 없음" },
      { name: "강플랭크", engName: "Gangplank", winRate: 52.7, tip: "오렌지로 세트 E 해제. 통 포킹으로 견제" }
    ]
  },
  "모르데카이저": {
    name: "모르데카이저",
    engName: "Mordekaiser",
    role: "탑",
    counters: [
      { name: "피오라", engName: "Fiora", winRate: 56.1, tip: "W 반격으로 모르데 궁 안에서도 승리. 급소 찍으면 녹음" },
      { name: "올라프", engName: "Olaf", winRate: 54.3, tip: "올라프 R로 모르데 궁 CC 무효. 도끼 투척 + 돌진 압도" },
      { name: "트린다미어", engName: "Tryndamere", winRate: 53.8, tip: "궁으로 모르데 궁 안에서 생존 후 딜로 제압" }
    ]
  },
  "케넨": {
    name: "케넨",
    engName: "Kennen",
    role: "탑",
    counters: [
      { name: "이렐리아", engName: "Irelia", winRate: 55.2, tip: "Q 돌진으로 케넨에 달라붙으면 원거리 이점 무효" },
      { name: "야스오", engName: "Yasuo", winRate: 54.1, tip: "바람 벽으로 Q 차단. 방패 패시브로 포킹 흡수" },
      { name: "요릭", engName: "Yorick", winRate: 53.3, tip: "소환수가 케넨에 달라붙어 궁 쓸 타이밍 안 줌" }
    ]
  },
  "닥터 문도": {
    name: "닥터 문도",
    engName: "DrMundo",
    role: "탑",
    counters: [
      { name: "피오라", engName: "Fiora", winRate: 55.4, tip: "급소 체력 비례 딜이라 문도 체력이 많을수록 더 아픔" },
      { name: "다리우스", engName: "Darius", winRate: 53.2, tip: "초반 출혈 압박으로 문도 성장 방해. 궁 처형 딜" },
      { name: "요릭", engName: "Yorick", winRate: 52.6, tip: "무덤 벽으로 문도 가두고 소환수 딜로 녹이기" }
    ]
  },
  "초가스": {
    name: "초가스",
    engName: "Chogath",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.5, tip: "초가스 덩치가 커서 일라오이 E, 촉수 전부 맞음" },
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 53.9, tip: "AP 지속 딜로 초가스 탱킹 무시. 궁으로 고립" },
      { name: "다리우스", engName: "Darius", winRate: 53.1, tip: "초반 올인으로 초가스 라인전 박살. 출혈 스택이 치명적" }
    ]
  },
  "뽀삐": {
    name: "뽀삐",
    engName: "Poppy",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.8, tip: "촉수 범위 내 싸움은 뽀삐도 불리. E 영혼 끌기에 취약" },
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 54.1, tip: "AP 딜이라 뽀삐 방어력 무시. 궁으로 고립시키면 탈출 불가" },
      { name: "다리우스", engName: "Darius", winRate: 53.3, tip: "출혈 스택으로 뽀삐 체력 지속 소모. 궁 처형딜" }
    ]
  },
  "레넥톤": {
    name: "레넥톤",
    engName: "Renekton",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.5, tip: "촉수 근처 싸움 절대 금지. E 맞으면 즉시 이탈" },
      { name: "볼리베어", engName: "Volibear", winRate: 53.8, tip: "볼리베어 Q 스턴 + 지속 딜에 레넥톤 짧은 교전이 통하지 않음" },
      { name: "퀸", engName: "Quinn", winRate: 53.2, tip: "원거리 견제 + E로 레넥톤 E 접근 차단" }
    ]
  },
  "퀸": {
    name: "퀸",
    engName: "Quinn",
    role: "탑",
    counters: [
      { name: "말파이트", engName: "Malphite", winRate: 55.7, tip: "6렙 궁으로 퀸 원샷. 패시브 방패로 포킹 버티기" },
      { name: "이렐리아", engName: "Irelia", winRate: 54.3, tip: "Q 돌진으로 퀸에 달라붙으면 원거리 이점 무력화" },
      { name: "뽀삐", engName: "Poppy", winRate: 52.8, tip: "W로 퀸 E 차단. 벽몰이로 역킬" }
    ]
  },
  "트린다미어": {
    name: "트린다미어",
    engName: "Tryndamere",
    role: "탑",
    counters: [
      { name: "말파이트", engName: "Malphite", winRate: 56.3, tip: "방어력 스택으로 트린다 자동공격 무력화. 궁으로 도주 불가" },
      { name: "뽀삐", engName: "Poppy", winRate: 54.2, tip: "W로 트린다 E 돌진 차단. 벽몰이로 제압" },
      { name: "나서스", engName: "Nasus", winRate: 53.1, tip: "W 둔화로 트린다 이동속도 박탈. 후반 스택으로 압도" }
    ]
  },
  "싱기드": {
    name: "싱기드",
    engName: "Singed",
    role: "탑",
    counters: [
      { name: "케넨", engName: "Kennen", winRate: 54.5, tip: "원거리 견제로 싱기드 접근 차단. 궁으로 팀파이트 압도" },
      { name: "퀸", engName: "Quinn", winRate: 53.8, tip: "원거리 + 기동력으로 싱기드 독에 안 걸림" },
      { name: "티모", engName: "Teemo", winRate: 53.0, tip: "원거리 견제 + W 이속으로 싱기드 뒤집기 회피" }
    ]
  },
  "볼리베어": {
    name: "볼리베어",
    engName: "Volibear",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.1, tip: "촉수 범위 싸움에서 볼리베어도 녹음. E 맞으면 후퇴" },
      { name: "피오라", engName: "Fiora", winRate: 53.5, tip: "W 반격으로 볼리베어 스턴 되돌리기. 급소 딜 강력" },
      { name: "요릭", engName: "Yorick", winRate: 52.9, tip: "소환수 + 무덤 벽으로 볼리베어 고립시키고 녹이기" }
    ]
  },
  "강플랭크": {
    name: "강플랭크",
    engName: "Gangplank",
    role: "탑",
    counters: [
      { name: "이렐리아", engName: "Irelia", winRate: 56.2, tip: "Q 돌진으로 강플랭크에 달라붙으면 통 쌓기 불가" },
      { name: "요릭", engName: "Yorick", winRate: 54.5, tip: "소환수가 강플 통 부수고 본체도 압박" },
      { name: "다리우스", engName: "Darius", winRate: 53.8, tip: "올인으로 강플 초반 약점 집중 공략. 오렌지 쿨 노리기" }
    ]
  },
  "올라프": {
    name: "올라프",
    engName: "Olaf",
    role: "탑",
    counters: [
      { name: "잭스", engName: "Jax", winRate: 53.8, tip: "잭스 E 회피가 올라프 E(고정 피해)에는 무의미" },
      { name: "말파이트", engName: "Malphite", winRate: 53.2, tip: "방어력으로 올라프 물리 딜 감소. 궁 후 팀 기여도 차이" },
      { name: "케넨", engName: "Kennen", winRate: 52.5, tip: "원거리 견제 + 스턴. 올라프 R 끝나면 카이팅" }
    ]
  },

  "트런들": {
    name: "트런들",
    engName: "Trundle",
    role: "탑",
    counters: [
      { name: "일라오이", engName: "Illaoi", winRate: 54.5, tip: "촉수 범위 싸움에서 트런들도 녹음. E 맞으면 절대 싸우지 말 것" },
      { name: "티모", engName: "Teemo", winRate: 53.8, tip: "원거리 견제 + 실명으로 트런들 기본 공격 무력화" },
      { name: "다리우스", engName: "Darius", winRate: 52.9, tip: "초반 출혈 스택으로 트런들 지속전투 이점 상쇄. 궁 처형딜" }
    ]
  },
  "아트록스": {
    name: "아트록스",
    engName: "Aatrox",
    role: "탑",
    counters: [
      { name: "피오라", engName: "Fiora", winRate: 55.8, tip: "W 반격으로 아트록스 Q 넉업 되돌리기. 급소 딜로 녹임" },
      { name: "이렐리아", engName: "Irelia", winRate: 54.2, tip: "Q 돌진으로 아트록스 Q 범위 안쪽으로 들어가면 딜 안 맞음" },
      { name: "세트", engName: "Sett", winRate: 53.5, tip: "W 진정한 근성으로 아트록스 딜 반사. 브실골에서 단순 조작 유리" }
    ]
  },
  "카밀": {
    name: "카밀",
    engName: "Camille",
    role: "탑",
    counters: [
      { name: "잭스", engName: "Jax", winRate: 55.5, tip: "E 회피로 카밀 Q2 고정 피해 무력화. 후반 1:1 압도" },
      { name: "다리우스", engName: "Darius", winRate: 54.0, tip: "카밀 접근하면 출혈 스택 쌓고 올인. 초반 유리" },
      { name: "레넥톤", engName: "Renekton", winRate: 53.2, tip: "짧은 교전으로 카밀 압도. W 스턴 후 이탈" }
    ]
  },

  // ==================== 미드 ====================

  "야스오": {
    name: "야스오",
    engName: "Yasuo",
    role: "미드",
    counters: [
      { name: "애니", engName: "Annie", winRate: 56.8, tip: "포인트 앤 클릭 스턴이라 바람 벽 무시. 브실골 야스오 천적 1위" },
      { name: "판테온", engName: "Pantheon", winRate: 55.4, tip: "W 점프 스턴 후 풀콤보. 야스오가 방패 올리기 전에 터짐" },
      { name: "말자하", engName: "Malzahar", winRate: 54.1, tip: "궁으로 야스오 고정. 패시브 방패로 올인 버티기" }
    ]
  },
  "요네": {
    name: "요네",
    engName: "Yone",
    role: "미드",
    counters: [
      { name: "애니", engName: "Annie", winRate: 56.5, tip: "스턴 + 티버로 요네 E 들어오는 순간 역킬" },
      { name: "판테온", engName: "Pantheon", winRate: 55.1, tip: "초반 레벨 2~3에 올인하면 요네 녹음" },
      { name: "말자하", engName: "Malzahar", winRate: 53.8, tip: "R로 요네 고정. 브실골 요네는 CC에 속수무책" }
    ]
  },
  "아리": {
    name: "아리",
    engName: "Ahri",
    role: "미드",
    counters: [
      { name: "애니", engName: "Annie", winRate: 54.2, tip: "포인트 앤 클릭 스턴으로 아리 궁 써도 잡음" },
      { name: "카사딘", engName: "Kassadin", winRate: 55.3, tip: "마법 방어 패시브로 아리 딜 흡수. 6렙 이후 스케일링 압도" },
      { name: "비에고", engName: "Viego", winRate: 52.7, tip: "근접 올인으로 아리 제압. 패시브 빙의로 전투 유지" }
    ]
  },
  "제드": {
    name: "제드",
    engName: "Zed",
    role: "미드",
    counters: [
      { name: "말자하", engName: "Malzahar", winRate: 56.3, tip: "패시브 방패로 제드 궁 버티기. R로 역고정하면 제드 증발" },
      { name: "리산드라", engName: "Lissandra", winRate: 54.5, tip: "제드 R 들어오면 자체 R로 무적. CC로 제드 무력화" },
      { name: "애니", engName: "Annie", winRate: 53.8, tip: "제드 궁 들어오면 스턴 + 풀콤보로 역킬" }
    ]
  },
  "럭스": {
    name: "럭스",
    engName: "Lux",
    role: "미드",
    counters: [
      { name: "피즈", engName: "Fizz", winRate: 57.1, tip: "E로 럭스 Q 회피. 6렙 상어 맞으면 럭스 즉사" },
      { name: "제드", engName: "Zed", winRate: 55.5, tip: "그림자로 스킬 회피 후 올인. 럭스는 근접에 약함" },
      { name: "카타리나", engName: "Katarina", winRate: 54.2, tip: "순보로 스킬 회피 후 올인. 브실골 럭스는 Q 빗나가면 무방비" }
    ]
  },
  "피즈": {
    name: "피즈",
    engName: "Fizz",
    role: "미드",
    counters: [
      { name: "말자하", engName: "Malzahar", winRate: 55.6, tip: "패시브 방패로 피즈 궁 버티기. 푸시력으로 로밍 억제" },
      { name: "리산드라", engName: "Lissandra", winRate: 54.8, tip: "자체 R로 피즈 올인 무효화. CC 체인으로 제압" },
      { name: "가리오", engName: "Galio", winRate: 54.2, tip: "마법 방어 + W 도발로 피즈 올인 완전 무력화" }
    ]
  },
  "애니": {
    name: "애니",
    engName: "Annie",
    role: "미드",
    counters: [
      { name: "제드", engName: "Zed", winRate: 54.5, tip: "궁으로 애니 사거리 밖에서 올인. 그림자로 스턴 회피 가능" },
      { name: "카사딘", engName: "Kassadin", winRate: 53.8, tip: "마법 방어 패시브 + Q 방해로 애니 딜 감소. 후반 스케일링" },
      { name: "비에고", engName: "Viego", winRate: 52.9, tip: "스턴 쿨 빠질 때 올인. 패시브 빙의로 전투 유지력 압도" }
    ]
  },
  "말자하": {
    name: "말자하",
    engName: "Malzahar",
    role: "미드",
    counters: [
      { name: "카사딘", engName: "Kassadin", winRate: 54.7, tip: "마법 방어 패시브 + Q 침묵 무시. 후반 스케일링 압도" },
      { name: "가리오", engName: "Galio", winRate: 53.5, tip: "마법 방어 탱킹으로 말자하 딜 흡수. W 도발로 R 끊기" },
      { name: "시비르", engName: "Sivir", winRate: 52.8, tip: "E 주문 방패로 말자하 R 완벽 차단" }
    ]
  },
  "카타리나": {
    name: "카타리나",
    engName: "Katarina",
    role: "미드",
    counters: [
      { name: "가리오", engName: "Galio", winRate: 56.5, tip: "W 도발로 카타리나 궁 즉시 끊기. 마법 방어로 딜 흡수" },
      { name: "카사딘", engName: "Kassadin", winRate: 55.0, tip: "Q로 카타리나 딜 방해. 마법 방어 패시브가 핵심" },
      { name: "애니", engName: "Annie", winRate: 54.3, tip: "카타리나 순보 들어오면 스턴 + 티버로 역킬" }
    ]
  },
  "이렐리아": {
    name: "이렐리아",
    engName: "Irelia",
    role: "미드",
    counters: [
      { name: "세트", engName: "Sett", winRate: 54.5, tip: "W 진정한 근성으로 이렐리아 딜 반사. 단순한 조작이 유리" },
      { name: "볼리베어", engName: "Volibear", winRate: 53.8, tip: "탱킹 + CC로 이렐리아 올인 대응. 브실골에서 조작 쉬움" },
      { name: "트린다미어", engName: "Tryndamere", winRate: 53.1, tip: "궁으로 이렐리아 올인 버티기. 스플릿 경쟁 유리" }
    ]
  },
  "가리오": {
    name: "가리오",
    engName: "Galio",
    role: "미드",
    counters: [
      { name: "피오라", engName: "Fiora", winRate: 54.2, tip: "W 반격으로 가리오 도발 되돌리기. AD 딜이라 마방 무의미" },
      { name: "카밀", engName: "Camille", winRate: 53.5, tip: "고정 피해로 가리오 탱킹 무시. 궁으로 고립" },
      { name: "다리우스", engName: "Darius", winRate: 52.8, tip: "AD 브루저라 가리오 마방 무의미. 올인으로 압도" }
    ]
  },
  "카사딘": {
    name: "카사딘",
    engName: "Kassadin",
    role: "미드",
    counters: [
      { name: "제드", engName: "Zed", winRate: 56.8, tip: "AD 딜이라 카사딘 마방 패시브 무시. 초반 올인으로 압살" },
      { name: "판테온", engName: "Pantheon", winRate: 55.5, tip: "초반 올인으로 카사딘 성장 차단. 브실골에서 카사딘 후반 도달 어려움" },
      { name: "르블랑", engName: "Leblanc", winRate: 54.0, tip: "초반 버스트로 카사딘 반복 킬. 후반 전에 게임 끝내기" }
    ]
  },
  "르블랑": {
    name: "르블랑",
    engName: "Leblanc",
    role: "미드",
    counters: [
      { name: "말자하", engName: "Malzahar", winRate: 55.2, tip: "패시브 방패로 르블랑 콤보 흡수. R로 고정하면 순삭" },
      { name: "가리오", engName: "Galio", winRate: 54.5, tip: "마법 방어 + W 도발로 르블랑 진입 시 역킬" },
      { name: "리산드라", engName: "Lissandra", winRate: 53.2, tip: "CC + 자체 R로 르블랑 버스트 대응. 푸시력 우위" }
    ]
  },
  "판테온": {
    name: "판테온",
    engName: "Pantheon",
    role: "미드",
    counters: [
      { name: "말자하", engName: "Malzahar", winRate: 54.8, tip: "R로 판테온 고정. 패시브 방패로 올인 버티기" },
      { name: "가리오", engName: "Galio", winRate: 53.5, tip: "마방 탱킹으로 판테온 딜 흡수. W 도발로 무력화" },
      { name: "초가스", engName: "Chogath", winRate: 52.8, tip: "탱킹 + 체력 회복으로 판테온 올인 버티기. 후반 스케일링" }
    ]
  },
  "비에고": {
    name: "비에고",
    engName: "Viego",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 55.1, tip: "체력 회복으로 비에고보다 지속전투 유리. R로 고정" },
      { name: "람머스", engName: "Rammus", winRate: 54.3, tip: "방어력 + 가시로 비에고 자해 유도. 도발로 제어" },
      { name: "아무무", engName: "Amumu", winRate: 53.0, tip: "CC 체인으로 비에고 무력화. 브실골에서 아무무 궁 한타 압도" }
    ]
  },
  "리산드라": {
    name: "리산드라",
    engName: "Lissandra",
    role: "미드",
    counters: [
      { name: "카사딘", engName: "Kassadin", winRate: 54.5, tip: "후반 스케일링으로 리산드라 압도. 마법 방어 패시브로 딜 흡수" },
      { name: "비에고", engName: "Viego", winRate: 53.2, tip: "리산드라 자체 R 끝나면 올인. 패시브 빙의로 전투 유지" },
      { name: "사일러스", engName: "Sylas", winRate: 52.8, tip: "리산드라 R 탈취로 역이용. AP 딜로 압도" }
    ]
  },
  "사일러스": {
    name: "사일러스",
    engName: "Sylas",
    role: "미드",
    counters: [
      { name: "카사딘", engName: "Kassadin", winRate: 54.0, tip: "마방 패시브로 사일러스 딜 감소. 후반 스케일링 우위" },
      { name: "말자하", engName: "Malzahar", winRate: 53.5, tip: "R 누르면 사일러스 무력화. 말자하 R은 탈취해도 효율 낮음" },
      { name: "가리오", engName: "Galio", winRate: 52.9, tip: "마방 탱킹 + W 도발로 사일러스 올인 차단" }
    ]
  },
  "다이애나": {
    name: "다이애나",
    engName: "Diana",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 54.5, tip: "체력 회복으로 다이애나 버스트 버티기. R로 고정" },
      { name: "람머스", engName: "Rammus", winRate: 53.8, tip: "방어력 + 가시로 다이애나 자해 유도" },
      { name: "아무무", engName: "Amumu", winRate: 53.0, tip: "궁 한타에서 다이애나보다 유리. 탱킹으로 버티기" }
    ]
  },

  "브랜드": {
    name: "브랜드",
    engName: "Brand",
    role: "미드",
    counters: [
      { name: "제드", engName: "Zed", winRate: 55.5, tip: "그림자로 브랜드 스킬 회피 후 올인. 브랜드는 이탈기 없음" },
      { name: "피즈", engName: "Fizz", winRate: 54.8, tip: "E로 브랜드 W 회피. 6렙 올인으로 순삭" },
      { name: "카사딘", engName: "Kassadin", winRate: 53.5, tip: "마방 패시브 + R 점멸로 브랜드 스킬 회피. 후반 압도" }
    ]
  },
  "탈론": {
    name: "탈론",
    engName: "Talon",
    role: "미드",
    counters: [
      { name: "말자하", engName: "Malzahar", winRate: 55.0, tip: "패시브 방패로 탈론 올인 버티기. R로 고정하면 순삭" },
      { name: "애니", engName: "Annie", winRate: 54.2, tip: "탈론 접근 시 스턴 + 풀콤보 역킬. 포인트 앤 클릭이라 회피 불가" },
      { name: "가리오", engName: "Galio", winRate: 53.5, tip: "마방 + W 도발로 탈론 올인 무력화. R로 탈론 로밍 대응" }
    ]
  },

  // ==================== 원딜 ====================

  "진": {
    name: "진",
    engName: "Jhin",
    role: "원딜",
    counters: [
      { name: "사미라", engName: "Samira", winRate: 55.3, tip: "올인으로 진 공속 약점 이용. 진 재장전 때 궁으로 녹임" },
      { name: "드레이븐", engName: "Draven", winRate: 54.8, tip: "초반 도끼 딜로 진 압도. 브실골 드레이븐 라인전 최강" },
      { name: "루시안", engName: "Lucian", winRate: 53.2, tip: "짧은 교전에서 압도적. 진 재장전 타이밍에 올인" }
    ]
  },
  "카이사": {
    name: "카이사",
    engName: "Kaisa",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 55.7, tip: "초반 딜 차이로 카이사 성장 완전 차단" },
      { name: "미스 포츈", engName: "MissFortune", winRate: 54.1, tip: "Q 도탄 + E 견제로 라인전 압도. 궁으로 한타 기여" },
      { name: "루시안", engName: "Lucian", winRate: 53.5, tip: "짧은 교전 반복으로 카이사 밀어붙이기" }
    ]
  },
  "이즈리얼": {
    name: "이즈리얼",
    engName: "Ezreal",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 56.8, tip: "초반 딜 차이 압도적. 브실골 이즈리얼은 Q만 던지다 밀림" },
      { name: "사미라", engName: "Samira", winRate: 54.2, tip: "W로 이즈리얼 Q 차단. 올인으로 녹이기" },
      { name: "루시안", engName: "Lucian", winRate: 53.5, tip: "접근전에서 이즈리얼보다 훨씬 강함" }
    ]
  },
  "바루스": {
    name: "바루스",
    engName: "Varus",
    role: "원딜",
    counters: [
      { name: "사미라", engName: "Samira", winRate: 55.5, tip: "W로 바루스 Q 차단. 올인하면 바루스 자체 이탈기 없음" },
      { name: "드레이븐", engName: "Draven", winRate: 55.0, tip: "초반 도끼 딜로 바루스 압도. 사거리 내 교전 유리" },
      { name: "루시안", engName: "Lucian", winRate: 53.3, tip: "기동력으로 바루스 R 회피. 짧은 교전에서 유리" }
    ]
  },
  "미스 포츈": {
    name: "미스 포츈",
    engName: "MissFortune",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 54.8, tip: "초반 1:1 교전에서 드레이븐이 압도. 도끼 딜 차이" },
      { name: "사미라", engName: "Samira", winRate: 54.2, tip: "W로 미포 Q 도탄 차단. 올인 시 미포 이탈기 없음" },
      { name: "루시안", engName: "Lucian", winRate: 53.0, tip: "기동력으로 미포 E 패시브 이속 버프 무력화. 짧은 교전 유리" }
    ]
  },
  "애쉬": {
    name: "애쉬",
    engName: "Ashe",
    role: "원딜",
    counters: [
      { name: "사미라", engName: "Samira", winRate: 55.8, tip: "W로 애쉬 R 차단. 올인하면 애쉬 이탈기 없어서 녹음" },
      { name: "드레이븐", engName: "Draven", winRate: 55.2, tip: "초반 도끼 딜에 애쉬 라인전 무너짐" },
      { name: "루시안", engName: "Lucian", winRate: 53.5, tip: "짧은 교전 + 대쉬로 애쉬 둔화 탈출. 근접 올인 유리" }
    ]
  },
  "징크스": {
    name: "징크스",
    engName: "Jinx",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 56.5, tip: "초반 딜 차이가 심각. 브실골 징크스는 초반에 무너지면 복구 어려움" },
      { name: "루시안", engName: "Lucian", winRate: 54.5, tip: "짧은 교전 + 대쉬로 징크스에 달라붙기. 이탈기 없음" },
      { name: "사미라", engName: "Samira", winRate: 54.0, tip: "올인 시 징크스 자체 이탈기 부재 이용. W로 챔프 차단" }
    ]
  },
  "사미라": {
    name: "사미라",
    engName: "Samira",
    role: "원딜",
    counters: [
      { name: "케이틀린", engName: "Caitlyn", winRate: 55.2, tip: "긴 사거리로 사미라 접근 전에 체력 소모. 함정으로 견제" },
      { name: "애쉬", engName: "Ashe", winRate: 53.8, tip: "둔화 + 긴 사거리로 사미라 접근 차단. R으로 올인 끊기" },
      { name: "진", engName: "Jhin", winRate: 53.2, tip: "W 속박 + 긴 사거리 4발로 사미라 접근 전에 견제" }
    ]
  },
  "드레이븐": {
    name: "드레이븐",
    engName: "Draven",
    role: "원딜",
    counters: [
      { name: "케이틀린", engName: "Caitlyn", winRate: 54.5, tip: "긴 사거리로 드레이븐 접근 차단. 함정으로 도끼 동선 방해" },
      { name: "징크스", engName: "Jinx", winRate: 53.0, tip: "후반 스케일링으로 드레이븐 압도. E로 접근 차단" },
      { name: "미스 포츈", engName: "MissFortune", winRate: 52.5, tip: "R 한타 기여도로 드레이븐보다 팀 유리. 후반 스케일링" }
    ]
  },
  "루시안": {
    name: "루시안",
    engName: "Lucian",
    role: "원딜",
    counters: [
      { name: "징크스", engName: "Jinx", winRate: 54.2, tip: "후반 스케일링으로 루시안 압도. 사거리 차이 활용" },
      { name: "케이틀린", engName: "Caitlyn", winRate: 53.8, tip: "긴 사거리로 루시안 짧은 사거리 약점 공략" },
      { name: "바루스", engName: "Varus", winRate: 53.0, tip: "R 이니시에이팅 + 포킹으로 루시안 접근 전 체력 소모" }
    ]
  },
  "케이틀린": {
    name: "케이틀린",
    engName: "Caitlyn",
    role: "원딜",
    counters: [
      { name: "사미라", engName: "Samira", winRate: 54.5, tip: "올인하면 케이틀린 긴 사거리 이점 무력화. W로 스킬 차단" },
      { name: "루시안", engName: "Lucian", winRate: 54.0, tip: "짧은 교전으로 케이틀린 녹이기. 대쉬로 함정 회피" },
      { name: "드레이븐", engName: "Draven", winRate: 53.5, tip: "초반 도끼 딜로 케이틀린 1:1 교전 압도" }
    ]
  },

  "시비르": {
    name: "시비르",
    engName: "Sivir",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 55.5, tip: "초반 도끼 딜로 시비르 압도. 시비르 방패 쿨 때 올인" },
      { name: "루시안", engName: "Lucian", winRate: 54.0, tip: "짧은 교전에서 시비르보다 유리. 대쉬로 부메랑 회피" },
      { name: "사미라", engName: "Samira", winRate: 53.2, tip: "올인으로 시비르 녹이기. W로 부메랑 차단" }
    ]
  },
  "칼리스타": {
    name: "칼리스타",
    engName: "Kalista",
    role: "원딜",
    counters: [
      { name: "애쉬", engName: "Ashe", winRate: 54.8, tip: "둔화로 칼리스타 점프 이속 감소. 사거리 차이로 견제" },
      { name: "미스 포츈", engName: "MissFortune", winRate: 54.0, tip: "E 둔화로 칼리스타 점프 방해. 궁으로 한타 기여" },
      { name: "케이틀린", engName: "Caitlyn", winRate: 53.5, tip: "긴 사거리 + 함정으로 칼리스타 접근 차단" }
    ]
  },
  "트위치": {
    name: "트위치",
    engName: "Twitch",
    role: "원딜",
    counters: [
      { name: "드레이븐", engName: "Draven", winRate: 56.2, tip: "초반 도끼 딜로 트위치 완전 압도. 트위치는 초반 약함" },
      { name: "루시안", engName: "Lucian", winRate: 54.5, tip: "짧은 교전 + 대쉬로 트위치 녹이기. 은신 풀리면 올인" },
      { name: "케이틀린", engName: "Caitlyn", winRate: 53.8, tip: "긴 사거리로 트위치 접근 차단. 함정으로 은신 견제" }
    ]
  },

  // ==================== 서포터 ====================

  "쓰레쉬": {
    name: "쓰레쉬",
    engName: "Thresh",
    role: "서포터",
    counters: [
      { name: "모르가나", engName: "Morgana", winRate: 57.3, tip: "E 블랙실드로 쓰레쉬 Q, E 전부 무력화. 브실골 최고의 카운터" },
      { name: "자이라", engName: "Zyra", winRate: 53.8, tip: "원거리 견제 + 식물로 쓰레쉬 접근 시 딜 교환 유리" },
      { name: "룰루", engName: "Lulu", winRate: 53.0, tip: "W 변이로 쓰레쉬 올인 끊기. 원거리 견제로 체력 소모" }
    ]
  },
  "레오나": {
    name: "레오나",
    engName: "Leona",
    role: "서포터",
    counters: [
      { name: "모르가나", engName: "Morgana", winRate: 58.2, tip: "E 블랙실드 한 개로 레오나 CC 전부 차단. 완벽한 카운터" },
      { name: "잔나", engName: "Janna", winRate: 55.5, tip: "Q 토네이도로 레오나 E 돌진 끊기. R로 밀어내기" },
      { name: "자이라", engName: "Zyra", winRate: 54.0, tip: "레오나 접근 전 식물 + 스킬로 체력 깎기. R로 역 이니시" }
    ]
  },
  "나미": {
    name: "나미",
    engName: "Nami",
    role: "서포터",
    counters: [
      { name: "블리츠크랭크", engName: "Blitzcrank", winRate: 55.5, tip: "Q 그랩 한 방에 나미 즉사. 브실골에서 나미는 포지셔닝 실수 잦음" },
      { name: "노틸러스", engName: "Nautilus", winRate: 54.8, tip: "올인 CC 체인에 나미 힐/버블 반응 못함" },
      { name: "레오나", engName: "Leona", winRate: 54.2, tip: "CC 체인으로 나미 순삭. 나미 힐로는 올인 딜 감당 불가" }
    ]
  },
  "유미": {
    name: "유미",
    engName: "Yuumi",
    role: "서포터",
    counters: [
      { name: "노틸러스", engName: "Nautilus", winRate: 58.5, tip: "유미 파트너에 올인하면 유미 힐로 감당 불가. 브실골 유미 천적" },
      { name: "레오나", engName: "Leona", winRate: 57.2, tip: "CC 체인으로 유미 파트너 집중 타격" },
      { name: "블리츠크랭크", engName: "Blitzcrank", winRate: 56.5, tip: "그랩으로 유미 파트너 끌어와서 순삭" }
    ]
  },
  "블리츠크랭크": {
    name: "블리츠크랭크",
    engName: "Blitzcrank",
    role: "서포터",
    counters: [
      { name: "모르가나", engName: "Morgana", winRate: 58.8, tip: "E 블랙실드로 그랩 맞아도 CC 무효. 브실골 블츠 완벽 카운터" },
      { name: "레오나", engName: "Leona", winRate: 53.5, tip: "그랩 당해도 탱커라 안 죽고 역으로 올인 가능" },
      { name: "시비르", engName: "Sivir", winRate: 53.0, tip: "E 주문 방패로 그랩 완벽 차단. 마나도 회복" }
    ]
  },
  "모르가나": {
    name: "모르가나",
    engName: "Morgana",
    role: "서포터",
    counters: [
      { name: "자이라", engName: "Zyra", winRate: 54.5, tip: "식물 + 포킹 딜로 모르가나 체력 소모. 블랙실드 쿨 때 올인" },
      { name: "소라카", engName: "Soraka", winRate: 53.8, tip: "지속 힐로 모르가나 Q 속박 딜 회복. 침묵으로 콤보 끊기" },
      { name: "룰루", engName: "Lulu", winRate: 53.0, tip: "W 변이 + 원거리 견제로 모르가나 압박. 블랙실드 쿨 노리기" }
    ]
  },
  "잔나": {
    name: "잔나",
    engName: "Janna",
    role: "서포터",
    counters: [
      { name: "소라카", engName: "Soraka", winRate: 54.2, tip: "지속 힐 + 침묵으로 잔나 껍데기 벗기기. 포킹전 유리" },
      { name: "자이라", engName: "Zyra", winRate: 53.5, tip: "식물 포킹에 잔나가 대응 어려움. 하드 딜 교환 유리" },
      { name: "노틸러스", engName: "Nautilus", winRate: 52.8, tip: "잔나 Q로 돌진 끊어도 R 대상 지정은 막을 수 없음" }
    ]
  },
  "노틸러스": {
    name: "노틸러스",
    engName: "Nautilus",
    role: "서포터",
    counters: [
      { name: "모르가나", engName: "Morgana", winRate: 57.5, tip: "블랙실드로 노틸러스 CC 전부 무력화" },
      { name: "잔나", engName: "Janna", winRate: 54.5, tip: "Q 토네이도로 노틸러스 돌진 끊기. R로 밀어내기" },
      { name: "룰루", engName: "Lulu", winRate: 53.2, tip: "W 변이로 노틸러스 올인 끊기. R 넉업으로 밀어내기" }
    ]
  },
  "룰루": {
    name: "룰루",
    engName: "Lulu",
    role: "서포터",
    counters: [
      { name: "소라카", engName: "Soraka", winRate: 54.0, tip: "지속 힐이 룰루 폴리 쿨보다 빠름. 침묵으로 W 끊기" },
      { name: "자이라", engName: "Zyra", winRate: 53.5, tip: "식물 포킹 딜이 룰루 방패보다 강함. E+Q 콤보 강력" },
      { name: "블리츠크랭크", engName: "Blitzcrank", winRate: 52.8, tip: "그랩 한 방에 룰루 녹음. 브실골에서 포지셔닝 미스 잦음" }
    ]
  },
  "소라카": {
    name: "소라카",
    engName: "Soraka",
    role: "서포터",
    counters: [
      { name: "블리츠크랭크", engName: "Blitzcrank", winRate: 56.8, tip: "그랩 한 방에 소라카 즉사. 브실골 소라카는 포지셔닝 약함" },
      { name: "노틸러스", engName: "Nautilus", winRate: 55.5, tip: "올인 CC로 소라카 힐 시간 안 줌. 순식간에 녹임" },
      { name: "레오나", engName: "Leona", winRate: 55.0, tip: "CC 체인으로 소라카 힐 전에 제압. 올인 서폿 천적" }
    ]
  },
  "자이라": {
    name: "자이라",
    engName: "Zyra",
    role: "서포터",
    counters: [
      { name: "블리츠크랭크", engName: "Blitzcrank", winRate: 54.8, tip: "그랩 맞으면 자이라 즉사. 물몸이라 올인에 약함" },
      { name: "노틸러스", engName: "Nautilus", winRate: 54.2, tip: "올인으로 자이라 녹이기. 탱킹으로 식물 딜 버티기" },
      { name: "레오나", engName: "Leona", winRate: 53.5, tip: "올인 CC에 자이라 대응 어려움. 식물 올리기 전에 터짐" }
    ]
  },

  "파이크": {
    name: "파이크",
    engName: "Pyke",
    role: "서포터",
    counters: [
      { name: "모르가나", engName: "Morgana", winRate: 56.5, tip: "E 블랙실드로 파이크 Q, E CC 전부 무력화" },
      { name: "레오나", engName: "Leona", winRate: 54.0, tip: "파이크보다 탱킹 우위. 올인 CC에 파이크 물몸이라 녹음" },
      { name: "노틸러스", engName: "Nautilus", winRate: 53.5, tip: "CC로 파이크 고정. 탱킹으로 파이크 궁 처형 라인 안 나옴" }
    ]
  },

  // ==================== 정글 ====================

  "리 신": {
    name: "리 신",
    engName: "LeeSin",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 56.5, tip: "체력 회복으로 리 신 버스트 버티기. 브실골 리 신은 인섹 실수 잦음" },
      { name: "람머스", engName: "Rammus", winRate: 55.2, tip: "방어력 + 가시로 리 신 물리 딜 반사. 도발로 무력화" },
      { name: "아무무", engName: "Amumu", winRate: 53.8, tip: "궁 한타가 리 신보다 팀 기여 압도적. 브실골에서 아무무 승률 최상위" }
    ]
  },
  "마스터 이": {
    name: "마스터 이",
    engName: "MasterYi",
    role: "정글",
    counters: [
      { name: "람머스", engName: "Rammus", winRate: 59.2, tip: "가시 + 도발로 마이 자해 유도. 브실골 1위 천적. 무조건 밴하거나 픽" },
      { name: "워윅", engName: "Warwick", winRate: 55.8, tip: "R로 마이 고정. 체력 회복으로 지속 전투 유리" },
      { name: "아무무", engName: "Amumu", winRate: 54.5, tip: "궁 CC로 마이 완전 무력화. 브실골에서 마이 대응 최적" }
    ]
  },
  "워윅": {
    name: "워윅",
    engName: "Warwick",
    role: "정글",
    counters: [
      { name: "람머스", engName: "Rammus", winRate: 54.5, tip: "가시 + 도발로 워윅 자해 유도. 방어력으로 딜 흡수" },
      { name: "올라프", engName: "Olaf", winRate: 53.2, tip: "R로 워윅 R CC 무시. 도끼 투척으로 카이팅" },
      { name: "트린다미어", engName: "Tryndamere", winRate: 52.5, tip: "궁으로 워윅 딜 버티기. 후반 1:1에서 유리" }
    ]
  },
  "아무무": {
    name: "아무무",
    engName: "Amumu",
    role: "정글",
    counters: [
      { name: "올라프", engName: "Olaf", winRate: 55.0, tip: "R로 아무무 CC 전부 무시. 정글 카운터 정글 압도" },
      { name: "리 신", engName: "LeeSin", winRate: 53.5, tip: "초반 정글 침입으로 아무무 성장 방해. 킥으로 궁 범위 밖으로" },
      { name: "비에고", engName: "Viego", winRate: 52.8, tip: "패시브 빙의로 아무무 잡은 뒤 팀파이트 역전" }
    ]
  },
  "람머스": {
    name: "람머스",
    engName: "Rammus",
    role: "정글",
    counters: [
      { name: "모르데카이저", engName: "Mordekaiser", winRate: 55.0, tip: "AP 딜이라 람머스 방어력 무시. 궁으로 고립시키면 탈출 불가" },
      { name: "사일러스", engName: "Sylas", winRate: 53.5, tip: "AP 딜로 람머스 방어력 무의미. 람머스 궁 탈취도 유용" },
      { name: "릴리아", engName: "Lillia", winRate: 52.8, tip: "AP 딜 + 카이팅으로 람머스 접근 차단. 도발 걸리기 전에 잠재움" }
    ]
  },
  "녹턴": {
    name: "녹턴",
    engName: "Nocturne",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 54.8, tip: "체력 회복으로 녹턴 버스트 버티기. R로 녹턴 고정" },
      { name: "람머스", engName: "Rammus", winRate: 54.2, tip: "방어력 + 가시로 녹턴 자해 유도. 도발로 무력화" },
      { name: "아무무", engName: "Amumu", winRate: 53.0, tip: "궁 CC로 녹턴 돌진 무력화. 한타 기여도 압도" }
    ]
  },
  "바이": {
    name: "바이",
    engName: "Vi",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 54.5, tip: "체력 회복으로 바이 콤보 버티기. R로 바이 고정" },
      { name: "람머스", engName: "Rammus", winRate: 53.8, tip: "방어력 + 가시로 바이 물리 딜 반사. 도발로 제어" },
      { name: "아무무", engName: "Amumu", winRate: 53.0, tip: "궁 한타에서 바이보다 팀 기여 압도적" }
    ]
  },
  "헤카림": {
    name: "헤카림",
    engName: "Hecarim",
    role: "정글",
    counters: [
      { name: "워윅", engName: "Warwick", winRate: 55.2, tip: "체력 회복으로 헤카림 버스트 버티기. R로 돌진 끊기" },
      { name: "람머스", engName: "Rammus", winRate: 54.0, tip: "도발 + 가시로 헤카림 자해 유도. 이속 차이도 적음" },
      { name: "아무무", engName: "Amumu", winRate: 52.8, tip: "궁 CC로 헤카림 돌진 무력화. 한타 이니시 경쟁에서 유리" }
    ]
  },
  "릴리아": {
    name: "릴리아",
    engName: "Lillia",
    role: "정글",
    counters: [
      { name: "녹턴", engName: "Nocturne", winRate: 55.5, tip: "궁으로 릴리아에 돌진하면 카이팅 불가. 공포로 고정" },
      { name: "바이", engName: "Vi", winRate: 54.2, tip: "R 대상 지정으로 릴리아 도주 불가. 올인에 릴리아 물몸" },
      { name: "헤카림", engName: "Hecarim", winRate: 53.0, tip: "돌진으로 릴리아에 달라붙기. 이속 경쟁에서 유리" }
    ]
  }
};

// 영어 이름 → 한글 이름 매핑 (검색용)
const ENG_TO_KR = {};
Object.values(CHAMPION_DATA).forEach(champ => {
  ENG_TO_KR[champ.engName.toLowerCase()] = champ.name;
});

// 모든 챔피언 이름 목록 (자동완성용)
const ALL_CHAMPION_NAMES = Object.keys(CHAMPION_DATA);
