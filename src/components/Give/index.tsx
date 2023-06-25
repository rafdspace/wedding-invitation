/** @jsxImportSource @emotion/react */
import React, { useContext, useState } from "react";
import { LocaleContext } from "../../context/LocaleContext";
import { useCopyToClipboard } from "../../helpers/useCopyToClipboard";
import Button from "../Button";
import ModalConfirmGift from "../ModalConfirmGift";
import { stySectionTitle } from "../styles";
import {
  txtConfirmationButton,
  txtCopied,
  txtCopyButton,
  txtGiveDescription,
  txtGiveNote,
  txtGiveTitle,
} from "./locales";
import { styGiveCard } from "./styles";

const ACCOUNT_INFO = [
  { name: "Adila Salma Khansa", number: "093832039302", bank: "BCA" },
  { name: "Rafdian Ramadhan", number: "32342352342", bank: "Gopay" },
];

const Give = () => {
  const { lang } = useContext(LocaleContext);
  const [value, copy] = useCopyToClipboard();
  const [isOpemModalConfirm, setIsOpenModalCOnfirm] = useState(false);

  return (
    <section>
      <div css={stySectionTitle}>
        <h1>{txtGiveTitle[lang]}</h1>
      </div>
      <p>{txtGiveDescription[lang]}</p>
      <div>
        <div>
          {ACCOUNT_INFO.map((item, index) => (
            <div key={index} css={styGiveCard}>
              <h2 className="bank-name">{item.bank}</h2>
              <p className="bank-number">{item.number}</p>
              <p className="bank-owner">a/n {item.name}</p>
              <Button onClick={() => copy(item.number)}>
                {value === item.number ? txtCopied[lang] : txtCopyButton[lang]}
              </Button>
            </div>
          ))}
        </div>
        <p>{txtGiveNote[lang]}</p>
        <Button onClick={() => setIsOpenModalCOnfirm(true)}>
          {txtConfirmationButton[lang]}
        </Button>
      </div>
      <ModalConfirmGift
        isOpen={isOpemModalConfirm}
        onClose={() => setIsOpenModalCOnfirm(false)}
        lang={lang}
      />
    </section>
  );
};

export default Give;
