import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4540 } from '../c45/c4540';
import { Component4541 } from '../c45/c4541';
import { Component4542 } from '../c45/c4542';

interface Item1513<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1513 { Compact, Expanded, Hidden }

export interface Component1513Props extends BaseProps {
  label?: string;
  initialMode?: Mode1513;
  children?: ReactNode;
}

function computeItems1513(seed: number, size: number): Item1513[] {
  const items: Item1513[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 476) % 997 });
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

export function Component1513({ id, depth, className, onSelect, label = 'Component 1513', initialMode = Mode1513.Compact }: Component1513Props) {
  const [mode, setMode] = useState<Mode1513>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1513(476, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1513.Compact ? Mode1513.Expanded : Mode1513.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1513.Hidden) return null;

  return (
    <section className={classNames('component-1513', className, mode === Mode1513.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1513.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4540 id={id + '-4540'} depth={depth + 1} onSelect={onSelect} />
        <Component4541 id={id + '-4541'} depth={depth + 1} onSelect={onSelect} />
        <Component4542 id={id + '-4542'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
