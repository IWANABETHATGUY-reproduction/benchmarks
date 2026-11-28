import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2203 } from '../c22/c2203';
import { Component2204 } from '../c22/c2204';
import { Component2205 } from '../c22/c2205';

interface Item734<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode734 { Compact, Expanded, Hidden }

export interface Component734Props extends BaseProps {
  label?: string;
  initialMode?: Mode734;
  children?: ReactNode;
}

function computeItems734(seed: number, size: number): Item734[] {
  const items: Item734[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 745) % 997 });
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

export function Component734({ id, depth, className, onSelect, label = 'Component 734', initialMode = Mode734.Compact }: Component734Props) {
  const [mode, setMode] = useState<Mode734>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems734(745, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode734.Compact ? Mode734.Expanded : Mode734.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode734.Hidden) return null;

  return (
    <section className={classNames('component-734', className, mode === Mode734.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode734.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2203 id={id + '-2203'} depth={depth + 1} onSelect={onSelect} />
        <Component2204 id={id + '-2204'} depth={depth + 1} onSelect={onSelect} />
        <Component2205 id={id + '-2205'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
