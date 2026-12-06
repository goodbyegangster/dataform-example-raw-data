/**
 * BigQuery のクエリジョブラベルを設定する SQL を生成する。
 * SQLX の pre_operations から呼び出す。
 *
 * @param {Object} [options={}] ラベルの設定。
 * @param {string} [options.environment=dataform.projectConfig.vars.environment] 環境名。
 * @param {string} [options.domain="raw_data"] データの分類名。
 * @param {string} [options.layer="staging"] 処理層。
 * @returns {string} 末尾に改行を含む SET query label 文。
 * @throws {Error} ラベル値が半角小文字・数字・アンダースコア・ハイフンの1〜63文字でない場合。
 */
function setQueryLabels({
  environment = dataform.projectConfig.vars.environment,
  domain = "raw_data",
  layer = "staging",
} = {}) {
  const labels = { environment, domain, layer };

  const pairs = Object.entries(labels).map(([key, value]) => {
    if (typeof value !== "string" || !/^[a-z0-9_-]{1,63}$/.test(value)) {
      throw new Error(`Invalid query label: ${key}=${value}`);
    }

    return `${key}:${value}`;
  });

  return `SET @@query_label = '${pairs.join(",")}';`;
}

module.exports = { setQueryLabels };
