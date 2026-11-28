import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4204 } from '../c42/c4204';
import { Component4205 } from '../c42/c4205';
import { Component4206 } from '../c42/c4206';

interface Item1401<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1401 { Compact, Expanded, Hidden }

export interface Component1401Props extends BaseProps {
  label?: string;
  initialMode?: Mode1401;
  children?: ReactNode;
}

function computeItems1401(seed: number, size: number): Item1401[] {
  const items: Item1401[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 849) % 997 });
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

export function Component1401({ id, depth, className, onSelect, label = 'Component 1401', initialMode = Mode1401.Compact }: Component1401Props) {
  const [mode, setMode] = useState<Mode1401>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1401(849, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1401.Compact ? Mode1401.Expanded : Mode1401.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1401.Hidden) return null;

  return (
    <section className={classNames('component-1401', className, mode === Mode1401.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1401.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4204 id={id + '-4204'} depth={depth + 1} onSelect={onSelect} />
        <Component4205 id={id + '-4205'} depth={depth + 1} onSelect={onSelect} />
        <Component4206 id={id + '-4206'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
