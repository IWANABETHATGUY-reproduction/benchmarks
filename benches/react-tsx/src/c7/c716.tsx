import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2149 } from '../c21/c2149';
import { Component2150 } from '../c21/c2150';
import { Component2151 } from '../c21/c2151';

interface Item716<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode716 { Compact, Expanded, Hidden }

export interface Component716Props extends BaseProps {
  label?: string;
  initialMode?: Mode716;
  children?: ReactNode;
}

function computeItems716(seed: number, size: number): Item716[] {
  const items: Item716[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 584) % 997 });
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

export function Component716({ id, depth, className, onSelect, label = 'Component 716', initialMode = Mode716.Compact }: Component716Props) {
  const [mode, setMode] = useState<Mode716>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems716(584, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode716.Compact ? Mode716.Expanded : Mode716.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode716.Hidden) return null;

  return (
    <section className={classNames('component-716', className, mode === Mode716.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode716.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2149 id={id + '-2149'} depth={depth + 1} onSelect={onSelect} />
        <Component2150 id={id + '-2150'} depth={depth + 1} onSelect={onSelect} />
        <Component2151 id={id + '-2151'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
