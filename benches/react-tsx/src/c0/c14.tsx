import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component43 } from './c43';
import { Component44 } from './c44';
import { Component45 } from './c45';

interface Item14<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode14 { Compact, Expanded, Hidden }

export interface Component14Props extends BaseProps {
  label?: string;
  initialMode?: Mode14;
  children?: ReactNode;
}

function computeItems14(seed: number, size: number): Item14[] {
  const items: Item14[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 247) % 997 });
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

export function Component14({ id, depth, className, onSelect, label = 'Component 14', initialMode = Mode14.Compact }: Component14Props) {
  const [mode, setMode] = useState<Mode14>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems14(247, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode14.Compact ? Mode14.Expanded : Mode14.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode14.Hidden) return null;

  return (
    <section className={classNames('component-14', className, mode === Mode14.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode14.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component43 id={id + '-43'} depth={depth + 1} onSelect={onSelect} />
        <Component44 id={id + '-44'} depth={depth + 1} onSelect={onSelect} />
        <Component45 id={id + '-45'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
