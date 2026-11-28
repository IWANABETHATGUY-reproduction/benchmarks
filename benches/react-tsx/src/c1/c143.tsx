import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component430 } from '../c4/c430';
import { Component431 } from '../c4/c431';
import { Component432 } from '../c4/c432';

interface Item143<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode143 { Compact, Expanded, Hidden }

export interface Component143Props extends BaseProps {
  label?: string;
  initialMode?: Mode143;
  children?: ReactNode;
}

function computeItems143(seed: number, size: number): Item143[] {
  const items: Item143[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 76) % 997 });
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

export function Component143({ id, depth, className, onSelect, label = 'Component 143', initialMode = Mode143.Compact }: Component143Props) {
  const [mode, setMode] = useState<Mode143>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems143(76, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode143.Compact ? Mode143.Expanded : Mode143.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode143.Hidden) return null;

  return (
    <section className={classNames('component-143', className, mode === Mode143.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode143.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component430 id={id + '-430'} depth={depth + 1} onSelect={onSelect} />
        <Component431 id={id + '-431'} depth={depth + 1} onSelect={onSelect} />
        <Component432 id={id + '-432'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
