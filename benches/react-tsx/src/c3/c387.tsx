import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1162 } from '../c11/c1162';
import { Component1163 } from '../c11/c1163';
import { Component1164 } from '../c11/c1164';

interface Item387<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode387 { Compact, Expanded, Hidden }

export interface Component387Props extends BaseProps {
  label?: string;
  initialMode?: Mode387;
  children?: ReactNode;
}

function computeItems387(seed: number, size: number): Item387[] {
  const items: Item387[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 205) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component387({ id, depth, className, onSelect, label = 'Component 387', initialMode = Mode387.Compact }: Component387Props) {
  const [mode, setMode] = useState<Mode387>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems387(205, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode387.Compact ? Mode387.Expanded : Mode387.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode387.Hidden) return null;

  return (
    <section className={classNames('component-387', className, mode === Mode387.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode387.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1162 id={id + '-1162'} depth={depth + 1} onSelect={onSelect} />
        <Component1163 id={id + '-1163'} depth={depth + 1} onSelect={onSelect} />
        <Component1164 id={id + '-1164'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
