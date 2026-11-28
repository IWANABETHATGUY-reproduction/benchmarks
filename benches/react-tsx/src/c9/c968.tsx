import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2905 } from '../c29/c2905';
import { Component2906 } from '../c29/c2906';
import { Component2907 } from '../c29/c2907';

interface Item968<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode968 { Compact, Expanded, Hidden }

export interface Component968Props extends BaseProps {
  label?: string;
  initialMode?: Mode968;
  children?: ReactNode;
}

function computeItems968(seed: number, size: number): Item968[] {
  const items: Item968[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 187) % 997 });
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

export function Component968({ id, depth, className, onSelect, label = 'Component 968', initialMode = Mode968.Compact }: Component968Props) {
  const [mode, setMode] = useState<Mode968>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems968(187, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode968.Compact ? Mode968.Expanded : Mode968.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode968.Hidden) return null;

  return (
    <section className={classNames('component-968', className, mode === Mode968.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode968.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2905 id={id + '-2905'} depth={depth + 1} onSelect={onSelect} />
        <Component2906 id={id + '-2906'} depth={depth + 1} onSelect={onSelect} />
        <Component2907 id={id + '-2907'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
