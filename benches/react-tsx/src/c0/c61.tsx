import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component184 } from '../c1/c184';
import { Component185 } from '../c1/c185';
import { Component186 } from '../c1/c186';

interface Item61<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode61 { Compact, Expanded, Hidden }

export interface Component61Props extends BaseProps {
  label?: string;
  initialMode?: Mode61;
  children?: ReactNode;
}

function computeItems61(seed: number, size: number): Item61[] {
  const items: Item61[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 933) % 997 });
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

export function Component61({ id, depth, className, onSelect, label = 'Component 61', initialMode = Mode61.Compact }: Component61Props) {
  const [mode, setMode] = useState<Mode61>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems61(933, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode61.Compact ? Mode61.Expanded : Mode61.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode61.Hidden) return null;

  return (
    <section className={classNames('component-61', className, mode === Mode61.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode61.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component184 id={id + '-184'} depth={depth + 1} onSelect={onSelect} />
        <Component185 id={id + '-185'} depth={depth + 1} onSelect={onSelect} />
        <Component186 id={id + '-186'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
