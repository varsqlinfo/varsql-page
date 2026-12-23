---
sidebar_position: 10
description: "VarSQL 코드 템플릿으로 테이블에서 SQL, MyBatis 문장, Java bean 을 만드는 방법."
---

# 코드 템플릿

테이블 정보로 SQL, MyBatis 문장, Java bean 같은 코드를 만드는 템플릿을 등록해 객체 우클릭 메뉴에서 씁니다.

## 템플릿 만들기

1. **도구 → 설정 → 코드 생성 설정** 을 엽니다.
2. 메뉴(그룹)를 추가하고 이름을 입력합니다.
3. 하위 메뉴를 추가합니다.
   - 이름
   - 보기 방식: 편집기에 넣기 / 결과 창
   - 템플릿
4. 예제 테이블로 결과를 미리 확인합니다. 오류가 있으면 줄과 열을 알려 줍니다.
5. **적용** 을 누릅니다.

설정은 JSON 파일로 **내보내기 / 가져오기** 할 수 있고, **기본값으로** 되돌릴 수 있습니다.

## 사용하기

객체 목록에서 테이블(또는 뷰)을 우클릭하고 만든 메뉴를 고릅니다.

## 문법

템플릿은 JEXL 문법이고 서버에서 실행합니다.

| 문법 | 내용 |
| --- | --- |
| `${식}` | 값 출력 |
| `$$ 문장` | 줄 맨 앞이 `$$` 인 줄은 스크립트(`if` / `for` / `var`)이고 출력되지 않습니다 |
| `${h:함수()}` | 도우미 함수 |

쓸 수 있는 값

- `table`: `name`, `remarks`
- `columns`: 컬럼 목록. 각 컬럼은 `name`, `typeName`, `typeCode`, `constraints`, `comment`, `nullable` 등

도우미 함수: `camelCase`, `pascalCase`, `upperCase`, `lowerCase`, `capitalize`, `bind`, `quote`, `join`, `names`, `sep`, `addChar`, `isPk`, `pkColumns`, `pkExcludeColumns`, `excludeColumns`, `javaType`

### 예: MyBatis insert

```
insert into ${table.name} (${h:join(h:names(columns), ', ')})
values (${h:join(h:bind(h:camelCase(h:names(columns))), ', ')});
```

### 예: PK 조건 delete

```
$$ var pks = h:pkColumns(columns);
delete from ${table.name}
$$ for (var i = 0; i < size(pks); ++i) { var c = pks[i];
${i == 0 ? 'where' : '  and'} ${c.name} = ${h:bind(c.name)}
$$ }
;
```

자세한 문법은 설정 화면의 **도움말** 에서 볼 수 있습니다.

:::caution
1.x 의 handlebars 템플릿은 2.0 에서 실행되지 않습니다. 새 문법으로 옮기거나 기본값으로 되돌리세요.
:::

## 텍스트 변환

같은 문법으로 **텍스트 변환** 템플릿도 만듭니다. SQL 편집기에서 글을 선택하고 도구 모음의 **텍스트 변환** 을 누르면, 선택한 글을 줄바꿈 / 탭 / 쉼표 / 공백으로 나눠 템플릿에 넣습니다. 여러 줄의 값을 IN 목록이나 문자열 배열로 바꿀 때 씁니다.
