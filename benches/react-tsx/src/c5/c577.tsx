import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1732 } from '../c17/c1732';
import { Component1733 } from '../c17/c1733';
import { Component1734 } from '../c17/c1734';

interface Item577<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode577 { Compact, Expanded, Hidden }

export interface Component577Props extends BaseProps {
  label?: string;
  initialMode?: Mode577;
  children?: ReactNode;
}

function computeItems577(seed: number, size: number): Item577[] {
  const items: Item577[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 291) % 997 });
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

export function Component577({ id, depth, className, onSelect, label = 'Component 577', initialMode = Mode577.Compact }: Component577Props) {
  const [mode, setMode] = useState<Mode577>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems577(291, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode577.Compact ? Mode577.Expanded : Mode577.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode577.Hidden) return null;

  return (
    <section className={classNames('component-577', className, mode === Mode577.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode577.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1732 id={id + '-1732'} depth={depth + 1} onSelect={onSelect} />
        <Component1733 id={id + '-1733'} depth={depth + 1} onSelect={onSelect} />
        <Component1734 id={id + '-1734'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
