import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1519 } from '../c15/c1519';
import { Component1520 } from '../c15/c1520';
import { Component1521 } from '../c15/c1521';

interface Item506<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode506 { Compact, Expanded, Hidden }

export interface Component506Props extends BaseProps {
  label?: string;
  initialMode?: Mode506;
  children?: ReactNode;
}

function computeItems506(seed: number, size: number): Item506[] {
  const items: Item506[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 416) % 997 });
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

export function Component506({ id, depth, className, onSelect, label = 'Component 506', initialMode = Mode506.Compact }: Component506Props) {
  const [mode, setMode] = useState<Mode506>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems506(416, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode506.Compact ? Mode506.Expanded : Mode506.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode506.Hidden) return null;

  return (
    <section className={classNames('component-506', className, mode === Mode506.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode506.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1519 id={id + '-1519'} depth={depth + 1} onSelect={onSelect} />
        <Component1520 id={id + '-1520'} depth={depth + 1} onSelect={onSelect} />
        <Component1521 id={id + '-1521'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
