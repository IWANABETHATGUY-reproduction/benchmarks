import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component565 } from '../c5/c565';
import { Component566 } from '../c5/c566';
import { Component567 } from '../c5/c567';

interface Item188<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode188 { Compact, Expanded, Hidden }

export interface Component188Props extends BaseProps {
  label?: string;
  initialMode?: Mode188;
  children?: ReactNode;
}

function computeItems188(seed: number, size: number): Item188[] {
  const items: Item188[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 110) % 997 });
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

export function Component188({ id, depth, className, onSelect, label = 'Component 188', initialMode = Mode188.Compact }: Component188Props) {
  const [mode, setMode] = useState<Mode188>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems188(110, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode188.Compact ? Mode188.Expanded : Mode188.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode188.Hidden) return null;

  return (
    <section className={classNames('component-188', className, mode === Mode188.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode188.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component565 id={id + '-565'} depth={depth + 1} onSelect={onSelect} />
        <Component566 id={id + '-566'} depth={depth + 1} onSelect={onSelect} />
        <Component567 id={id + '-567'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
