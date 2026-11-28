import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4267 } from '../c42/c4267';
import { Component4268 } from '../c42/c4268';
import { Component4269 } from '../c42/c4269';

interface Item1422<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1422 { Compact, Expanded, Hidden }

export interface Component1422Props extends BaseProps {
  label?: string;
  initialMode?: Mode1422;
  children?: ReactNode;
}

function computeItems1422(seed: number, size: number): Item1422[] {
  const items: Item1422[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 858) % 997 });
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

export function Component1422({ id, depth, className, onSelect, label = 'Component 1422', initialMode = Mode1422.Compact }: Component1422Props) {
  const [mode, setMode] = useState<Mode1422>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1422(858, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1422.Compact ? Mode1422.Expanded : Mode1422.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1422.Hidden) return null;

  return (
    <section className={classNames('component-1422', className, mode === Mode1422.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1422.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4267 id={id + '-4267'} depth={depth + 1} onSelect={onSelect} />
        <Component4268 id={id + '-4268'} depth={depth + 1} onSelect={onSelect} />
        <Component4269 id={id + '-4269'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
